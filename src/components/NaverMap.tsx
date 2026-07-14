'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

declare global {
  interface Window { naver: any; }
}

export interface MapSite {
  id: number;
  lat: number;
  lng: number;
  name: string;
  headcount: number;
  wage: string;
  status: '긴급' | '모집중' | '마감임박';
  trade: string;
  x: string; // 이미지 위치 %
  y: string;
}

const SITES: MapSite[] = [
  { id:1, lat:37.5100, lng:127.0560, name:'자이 아파트 설비 공사',  headcount:3, wage:'35만원', status:'긴급',   trade:'소방',   x:'22%', y:'55%' },
  { id:2, lat:37.4979, lng:127.0276, name:'힐스테이트 전기 배선',   headcount:2, wage:'32만원', status:'모집중', trade:'전기',   x:'38%', y:'68%' },
  { id:3, lat:37.5171, lng:127.0473, name:'레미안 소방 설비',        headcount:2, wage:'38만원', status:'긴급',   trade:'소방',   x:'58%', y:'42%' },
  { id:4, lat:37.5248, lng:127.0379, name:'푸르지오 토목 공사',      headcount:4, wage:'30만원', status:'모집중', trade:'토목',   x:'45%', y:'28%' },
  { id:5, lat:37.5033, lng:127.0449, name:'올림픽파크 설비 공사',    headcount:3, wage:'34만원', status:'마감임박', trade:'설비', x:'62%', y:'65%' },
  { id:6, lat:37.5320, lng:127.0120, name:'롯데캐슬 냉난방 공사',    headcount:2, wage:'36만원', status:'긴급',   trade:'냉난방', x:'18%', y:'33%' },
  { id:7, lat:37.5445, lng:127.0557, name:'현대건설 인테리어',        headcount:5, wage:'28만원', status:'모집중', trade:'인테리어',x:'70%', y:'20%' },
];

const STATUS_COLOR: Record<string, string> = {
  '긴급':    'bg-red-500',
  '모집중':  'bg-blue-600',
  '마감임박':'bg-orange-500',
};

interface NaverMapProps {
  selectedTrade?: string;
  onSiteClick?: (site: MapSite) => void;
}

export default function NaverMap({ selectedTrade = '전체', onSiteClick }: NaverMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [selectedSite, setSelectedSite] = useState<MapSite | null>(null);
  const [useApi, setUseApi] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;
  const hasValidKey = clientId && !clientId.includes('여기에');

  // API 방식
  useEffect(() => {
    if (!hasValidKey) return;
    if (window.naver?.maps) { initMap(); return; }
    const script = document.createElement('script');
    script.src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${clientId}`;
    script.async = true;
    script.onload = () => { setUseApi(true); initMap(); };
    script.onerror = () => setUseApi(false);
    document.head.appendChild(script);
    return () => { if (document.head.contains(script)) document.head.removeChild(script); };
  }, [clientId]);

  function initMap() {
    if (!mapRef.current) return;
    const map = new window.naver.maps.Map(mapRef.current, {
      center: new window.naver.maps.LatLng(37.5200, 127.0400),
      zoom: 13,
      mapTypeControl: false,
      zoomControl: true,
      zoomControlOptions: { position: window.naver.maps.Position.TOP_RIGHT },
    });
    mapInstance.current = map;
    renderApiMarkers(map, selectedTrade);
  }

  function renderApiMarkers(map: any, trade: string) {
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];
    const filtered = trade === '전체' ? SITES : SITES.filter(s => s.trade === trade);
    filtered.forEach(site => {
      const colorMap: Record<string, string> = { '긴급':'#ef4444', '모집중':'#2563eb', '마감임박':'#f97316' };
      const marker = new window.naver.maps.Marker({
        position: new window.naver.maps.LatLng(site.lat, site.lng),
        map,
        icon: {
          content: `<div style="background:${colorMap[site.status]};color:#fff;padding:6px 10px;border-radius:10px;font-size:12px;font-weight:700;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,0.25);font-family:'Pretendard',sans-serif;cursor:pointer;line-height:1.4">
            ${site.headcount}명 모집<br/><span style="font-size:10px;opacity:0.9">일 ${site.wage}</span></div>`,
          anchor: new window.naver.maps.Point(32, 22),
        },
      });
      window.naver.maps.Event.addListener(marker, 'click', () => {
        setSelectedSite(site);
        onSiteClick?.(site);
      });
      markersRef.current.push(marker);
    });
  }

  useEffect(() => {
    if (mapInstance.current) renderApiMarkers(mapInstance.current, selectedTrade);
  }, [selectedTrade]);

  const filteredSites = selectedTrade === '전체' ? SITES : SITES.filter(s => s.trade === selectedTrade);

  // API 없으면 이미지 지도
  if (!hasValidKey) {
    return (
      <div className="w-full h-full relative rounded-2xl overflow-hidden">
        {/* 네이버 지도 실제 느낌 정적 이미지 */}
        <Image
          src="/naver-map.jpg"
          alt="네이버 지도"
          fill
          className="object-cover"
        />
        {/* 지도 느낌 오버레이 */}
        <div className="absolute inset-0 bg-blue-950/10" />

        {/* 지역명 표시 */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-xl px-3 py-1.5 shadow-md">
          <p className="text-xs font-bold text-gray-700">서울특별시 · {filteredSites.length}곳 모집 중</p>
        </div>

        {/* 마커 핀 */}
        {filteredSites.map((site) => (
          <button
            key={site.id}
            className="absolute group"
            style={{ left: site.x, top: site.y, transform: 'translate(-50%,-50%)' }}
            onClick={() => setSelectedSite(selectedSite?.id === site.id ? null : site)}
          >
            <div className={`${STATUS_COLOR[site.status]} text-white text-xs px-2.5 py-1.5 rounded-xl font-bold shadow-lg group-hover:scale-110 transition-transform whitespace-nowrap leading-tight`}>
              {site.headcount}명 모집<br />
              <span className="text-[10px] opacity-90">일 {site.wage}</span>
            </div>
            {/* 핀 꼬리 */}
            <div className={`w-2 h-2 ${STATUS_COLOR[site.status]} rotate-45 mx-auto -mt-1 shadow-sm`} />
          </button>
        ))}

        {filteredSites.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-4 text-center shadow-lg">
              <p className="text-sm font-bold text-gray-700">해당 공종의 현장이 없습니다</p>
            </div>
          </div>
        )}

        {/* 팝업 */}
        {selectedSite && (
          <div className="absolute bottom-3 left-3 right-3 md:right-auto md:w-64 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 z-10">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className={`text-xs px-2 py-0.5 rounded-full text-white font-bold ${STATUS_COLOR[selectedSite.status]}`}>
                  {selectedSite.status}
                </span>
                <h4 className="font-extrabold text-gray-900 mt-1.5 text-sm">{selectedSite.name}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{selectedSite.trade} · {selectedSite.headcount}명 모집</p>
              </div>
              <button onClick={() => setSelectedSite(null)} className="text-gray-400 hover:text-gray-600 text-xl leading-none ml-2">×</button>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-blue-700 font-extrabold">일 {selectedSite.wage}</p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-xl font-bold transition-colors">지원하기</button>
            </div>
          </div>
        )}

        {/* 줌 버튼 (UI 참고용) */}
        <div className="absolute top-3 right-3 flex flex-col gap-1">
          <button className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg shadow-md text-gray-700 font-bold hover:bg-white transition-colors flex items-center justify-center">+</button>
          <button className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-lg shadow-md text-gray-700 font-bold hover:bg-white transition-colors flex items-center justify-center">−</button>
        </div>

        {/* 네이버 지도 워터마크 스타일 */}
        <div className="absolute bottom-2 right-2 bg-white/70 backdrop-blur-sm rounded px-2 py-0.5">
          <p className="text-[10px] text-gray-500 font-medium">© 지도 이미지 (API 키 설정 시 실제 지도 표시)</p>
        </div>
      </div>
    );
  }

  // API 있으면 실제 네이버 지도
  return (
    <div className="w-full h-full relative rounded-2xl overflow-hidden">
      <div ref={mapRef} className="w-full h-full" />
      {selectedSite && (
        <div className="absolute bottom-3 left-3 right-3 md:right-auto md:w-64 bg-white rounded-2xl shadow-2xl p-4 border border-gray-100 z-10">
          <div className="flex items-start justify-between mb-3">
            <div>
              <span className={`text-xs px-2 py-0.5 rounded-full text-white font-bold ${STATUS_COLOR[selectedSite.status]}`}>{selectedSite.status}</span>
              <h4 className="font-extrabold text-gray-900 mt-1.5 text-sm">{selectedSite.name}</h4>
              <p className="text-xs text-gray-500 mt-0.5">{selectedSite.trade} · {selectedSite.headcount}명 모집</p>
            </div>
            <button onClick={() => setSelectedSite(null)} className="text-gray-400 hover:text-gray-600 text-xl leading-none ml-2">×</button>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-blue-700 font-extrabold">일 {selectedSite.wage}</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-4 py-2 rounded-xl font-bold transition-colors">지원하기</button>
          </div>
        </div>
      )}
    </div>
  );
}
