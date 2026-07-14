'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Star, MapPin, Clock, User, Plus, Search, X } from 'lucide-react';

const equipmentTypes = ['전체', '굴삭기', '크레인', '지게차', '로더', '드릴', '믹서'];
const statuses = ['전체', '신품', '중고', '렌탈'];
const sortOptions = ['최신순', '가격 낮은순', '가격 높은순', '평점순'];

const ALL_EQUIPMENTS = [
  { id:1, name:'현대 R220LC-9S 굴삭기', type:'굴삭기', year:'2021년식', hours:'1,200시간', location:'경기 화성시', seller:'김철수', rating:4.8, priceNum:85000000, price:'85,000,000', unit:'원', badge:'추천', status:'중고', tags:['저작업시간','정비완료','즉시인도'], img:'https://images.unsplash.com/photo-1627846483597-15d3fad9c2b2?w=400&h=250&fit=crop' },
  { id:2, name:'타워크레인 TC-6013', type:'크레인', year:'2022년식', hours:null, location:'서울 강남구', seller:'대한중장비', rating:4.9, priceNum:3500000, price:'3,500,000', unit:'원/월', badge:'추천', status:'렌탈', tags:['설치포함','정기점검','원격제어'], img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop' },
  { id:3, name:'두산 D30S-7 지게차', type:'지게차', year:'2020년식', hours:'2,800시간', location:'인천 남동구', seller:'박민수', rating:4.6, priceNum:18000000, price:'18,000,000', unit:'원', badge:null, status:'중고', tags:['타이어신품','유압양호','실내저장'], img:'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=250&fit=crop' },
  { id:4, name:'볼보 L90H 휠로더', type:'로더', year:'2019년식', hours:'3,500시간', location:'경기 평택시', seller:'정수진', rating:4.7, priceNum:72000000, price:'72,000,000', unit:'원', badge:null, status:'중고', tags:['엔진오버홀','4WD','버킷양호'], img:'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop' },
  { id:5, name:'아틀라스콥코 ROC D7 드릴', type:'드릴', year:'2024년식', hours:null, location:'서울 송파구', seller:'한국중장비', rating:5.0, priceNum:125000000, price:'125,000,000', unit:'원', badge:'추천', status:'신품', tags:['신품','무상AS','자동제어'], img:'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop' },
  { id:6, name:'콘크리트 믹서 트럭 12㎥', type:'믹서', year:'2023년식', hours:null, location:'경기 용인시', seller:'대성레미콘', rating:4.8, priceNum:1800000, price:'1,800,000', unit:'원/월', badge:null, status:'렌탈', tags:['기사포함','GPS추적','자동세척'], img:'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?w=400&h=250&fit=crop' },
  { id:7, name:'삼성 SL150V 굴삭기', type:'굴삭기', year:'2022년식', hours:'800시간', location:'경기 시흥시', seller:'삼성중공업', rating:4.9, priceNum:95000000, price:'95,000,000', unit:'원', badge:'추천', status:'중고', tags:['저작업시간','정비완료'], img:'https://images.unsplash.com/photo-1627846483597-15d3fad9c2b2?w=400&h=250&fit=crop&sat=-50' },
  { id:8, name:'코마츠 D65PX 불도저', type:'로더', year:'2020년식', hours:'2,100시간', location:'부산 강서구', seller:'코마츠코리아', rating:4.5, priceNum:65000000, price:'65,000,000', unit:'원', badge:null, status:'중고', tags:['GPS장착','에어컨','정비완료'], img:'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop&sat=-30' },
];

export default function EquipmentPage() {
  const [activeType, setActiveType] = useState('전체');
  const [activeStatus, setActiveStatus] = useState('전체');
  const [activeSort, setActiveSort] = useState('최신순');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    let list = [...ALL_EQUIPMENTS];
    if (activeType !== '전체') list = list.filter(e => e.type === activeType);
    if (activeStatus !== '전체') list = list.filter(e => e.status === activeStatus);
    if (searchQuery) list = list.filter(e => e.name.includes(searchQuery) || e.location.includes(searchQuery) || e.seller.includes(searchQuery));
    if (activeSort === '가격 낮은순') list.sort((a, b) => a.priceNum - b.priceNum);
    else if (activeSort === '가격 높은순') list.sort((a, b) => b.priceNum - a.priceNum);
    else if (activeSort === '평점순') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeType, activeStatus, activeSort, searchQuery]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-52 flex items-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&h=400&fit=crop" alt="장비 거래" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/88 to-blue-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-blue-300 text-xs px-3 py-1 rounded-full mb-3 border border-white/10 font-semibold">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />신뢰할 수 있는 거래
            </span>
            <h1 className="text-3xl font-extrabold text-white mb-1">건설 장비 거래 플랫폼</h1>
            <p className="text-gray-300 text-sm font-medium">검증된 판매자의 중장비를 안전하게 거래하세요</p>
          </div>
          <Link href="/equipment/register" className="hidden md:flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-100 shadow-lg transition-all">
            <Plus size={16} />장비 등록
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-4 gap-4 text-center">
            {[['1,247','등록 장비'],['856','이번 달 거래'],['98.7%','거래 만족도'],['4.9','평균 평점']].map(([v,l])=>(
              <div key={l}><div className="text-2xl font-extrabold text-blue-700">{v}</div><div className="text-gray-500 text-xs mt-0.5 font-medium">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Search */}
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full border border-gray-200 rounded-2xl pl-11 pr-10 py-3.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-medium"
            placeholder="장비명, 지역, 판매자 검색..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="space-y-3 mb-8">
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">장비 종류</p>
            <div className="flex gap-2 flex-wrap">
              {equipmentTypes.map((t) => (
                <button key={t} onClick={() => setActiveType(t)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${activeType === t ? 'bg-gray-900 text-white border-gray-900 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide mb-2">상태</p>
            <div className="flex gap-2 flex-wrap">
              {statuses.map((s) => (
                <button key={s} onClick={() => setActiveStatus(s)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${activeStatus === s ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="font-bold text-gray-900 text-lg">
            {filtered.length}개의 장비
            {(activeType !== '전체' || activeStatus !== '전체' || searchQuery) && (
              <button onClick={() => { setActiveType('전체'); setActiveStatus('전체'); setSearchQuery(''); }}
                className="ml-3 text-xs text-gray-400 hover:text-red-500 underline font-normal">초기화</button>
            )}
          </p>
          <div className="flex gap-2">
            {sortOptions.map(opt => (
              <button key={opt} onClick={() => setActiveSort(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${activeSort === opt ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 font-semibold">검색 결과가 없습니다</p>
            <p className="text-gray-400 text-sm mt-1">다른 조건으로 검색해보세요</p>
            <button onClick={() => { setActiveType('전체'); setActiveStatus('전체'); setSearchQuery(''); }}
              className="mt-4 text-blue-600 text-sm underline">필터 초기화</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((eq) => (
              <Link href={`/equipment/${eq.id}`} key={eq.id} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:-translate-y-0.5 block group">
                <div className="relative h-48 overflow-hidden">
                  <Image src={eq.img} alt={eq.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  {eq.badge && <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow-md">★ {eq.badge}</span>}
                  <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full font-semibold">{eq.status}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-blue-600 font-bold mb-1">{eq.type}</p>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-extrabold text-gray-900 text-sm leading-snug">{eq.name}</h3>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-2 bg-yellow-50 px-2 py-0.5 rounded-lg">
                      <Star size={11} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-bold text-yellow-700">{eq.rating}</span>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-gray-500 mb-3">
                    <div className="flex items-center gap-1.5"><Clock size={11} />{eq.year}{eq.hours ? ` · ${eq.hours}` : ''}</div>
                    <div className="flex items-center gap-1.5"><MapPin size={11} />{eq.location}</div>
                    <div className="flex items-center gap-1.5"><User size={11} />{eq.seller}</div>
                  </div>
                  <div className="flex gap-1.5 flex-wrap mb-4">
                    {eq.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full border border-blue-100 font-medium">{tag}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div>
                      <span className="text-xl font-extrabold text-gray-900">{eq.price}</span>
                      <span className="text-xs text-gray-500 ml-1">{eq.unit}</span>
                    </div>
                    <button className="bg-gray-900 hover:bg-blue-600 text-white text-xs px-4 py-2 rounded-xl transition-colors font-bold">상세보기</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="text-center mt-12">
            <button className="border-2 border-gray-200 text-gray-600 px-8 py-3 rounded-xl text-sm font-bold hover:border-blue-300 hover:text-blue-600 transition-colors">
              더 많은 장비 보기
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
