'use client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Star, MapPin, Clock, CheckCircle, Search, X, SlidersHorizontal } from 'lucide-react';

const ALL_WORKERS = [
  { id:1, name:'김철수', trade:'토목', experience:'경력 8년', expYears:8, location:'서울 강남구', rating:4.9, reviews:127, wageNum:45000, wage:'4.5만원', completedJobs:89, rehireRate:92, certs:['토목기사','건설안전기사'], skills:['토공','기초','배수'], img:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face', available:true },
  { id:2, name:'이영희', trade:'전기', experience:'경력 6년', expYears:6, location:'서울 서초구', rating:4.8, reviews:98, wageNum:42000, wage:'4.2만원', completedJobs:64, rehireRate:88, certs:['전기기사','전공공사'], skills:['배선','배전반','EV충전'], img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face', available:true },
  { id:3, name:'박민수', trade:'소방', experience:'경력 10년', expYears:10, location:'서울 송파구', rating:5.0, reviews:156, wageNum:48000, wage:'4.8만원', completedJobs:189, rehireRate:95, certs:['소방설비기사(기계)','소방설비기사(전기)'], skills:['스프링클러','소화전','감지기'], img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face', available:false },
  { id:4, name:'정수진', trade:'설비', experience:'경력 7년', expYears:7, location:'경기 성남시', rating:4.7, reviews:83, wageNum:40000, wage:'4.0만원', completedJobs:112, rehireRate:85, certs:['배관기능사','위생설비기사'], skills:['급배수','위생','소화배관'], img:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=face', available:true },
  { id:5, name:'최동욱', trade:'인테리어', experience:'경력 5년', expYears:5, location:'서울 마포구', rating:4.6, reviews:71, wageNum:38000, wage:'3.8만원', completedJobs:58, rehireRate:82, certs:['실내건축기능사'], skills:['도장','타일','몰딩'], img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=face', available:true },
  { id:6, name:'강민지', trade:'냉난방', experience:'경력 9년', expYears:9, location:'경기 수원시', rating:4.9, reviews:134, wageNum:46000, wage:'4.6만원', completedJobs:145, rehireRate:91, certs:['공조냉동기계기사','냉동기계기능사'], skills:['에어컨','환기','보일러'], img:'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=120&h=120&fit=crop&crop=face', available:true },
  { id:7, name:'한준혁', trade:'토목', experience:'경력 12년', expYears:12, location:'인천 부평구', rating:4.8, reviews:201, wageNum:50000, wage:'5.0만원', completedJobs:230, rehireRate:94, certs:['토목기사','토질및기초기술사'], skills:['터널','교량','기초공사'], img:'https://images.unsplash.com/photo-1463453091185-61582044d556?w=120&h=120&fit=crop&crop=face', available:true },
  { id:8, name:'오서연', trade:'전기', experience:'경력 4년', expYears:4, location:'경기 용인시', rating:4.5, reviews:45, wageNum:38000, wage:'3.8만원', completedJobs:38, rehireRate:80, certs:['전기기능사'], skills:['조명','콘센트','배선관리'], img:'https://images.unsplash.com/photo-1494790108755-2616b9c3b9f4?w=120&h=120&fit=crop&crop=face', available:true },
];

const trades = ['전체', '토목', '전기', '소방', '설비', '인테리어', '냉난방'];
const sortOptions = ['평점순', '시급 낮은순', '시급 높은순', '경력순'];

export default function MatchingPage() {
  const [activeTrade, setActiveTrade] = useState('전체');
  const [activeSort, setActiveSort] = useState('평점순');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    let list = [...ALL_WORKERS];
    if (activeTrade !== '전체') list = list.filter(w => w.trade === activeTrade);
    if (showAvailableOnly) list = list.filter(w => w.available);
    if (searchQuery) list = list.filter(w =>
      w.name.includes(searchQuery) || w.trade.includes(searchQuery) ||
      w.location.includes(searchQuery) || w.skills.some(s => s.includes(searchQuery))
    );
    if (activeSort === '평점순') list.sort((a, b) => b.rating - a.rating);
    else if (activeSort === '시급 낮은순') list.sort((a, b) => a.wageNum - b.wageNum);
    else if (activeSort === '시급 높은순') list.sort((a, b) => b.wageNum - a.wageNum);
    else if (activeSort === '경력순') list.sort((a, b) => b.expYears - a.expYears);
    return list;
  }, [activeTrade, activeSort, searchQuery, showAvailableOnly]);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-60 flex items-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&h=500&fit=crop" alt="인력 매칭" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 to-blue-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-3xl font-extrabold text-white mb-2">검증된 기술자 찾기</h1>
          <p className="text-gray-300 text-sm mb-5 font-medium">자격증과 경력이 검증된 숙련 기술자를 실시간으로 매칭하세요</p>
          <div className="flex gap-3 max-w-2xl">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                className="w-full bg-white/95 backdrop-blur-sm rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 font-medium"
                placeholder="기술자 이름, 공종, 지역, 기술 검색..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X size={14} />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className={`px-4 py-3 rounded-xl border transition-all font-semibold text-sm flex items-center gap-2 ${showFilter ? 'bg-white text-gray-900' : 'bg-white/20 backdrop-blur-sm text-white border-white/20'}`}
            >
              <SlidersHorizontal size={15} />필터
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8 p-5 bg-gray-50 rounded-2xl">
          {[['1,247','활성 기술자'],['856','이번 달 매칭'],['98.7%','매칭 성공률'],['4.9','평균 평점']].map(([v,l])=>(
            <div key={l} className="text-center">
              <div className="text-2xl font-extrabold text-blue-700">{v}</div>
              <div className="text-gray-500 text-xs mt-0.5 font-medium">{l}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2 flex-wrap mb-4">
          {trades.map((t) => (
            <button key={t} onClick={() => setActiveTrade(t)}
              className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${activeTrade === t ? 'bg-gray-900 text-white border-gray-900 shadow-sm' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <p className="font-bold text-gray-900">
              <span className="text-blue-600">{filtered.length}</span>명의 기술자
            </p>
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
              <div
                onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                className={`w-10 h-5 rounded-full transition-colors flex items-center ${showAvailableOnly ? 'bg-blue-600' : 'bg-gray-200'}`}
              >
                <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform mx-0.5 ${showAvailableOnly ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
              <span className="font-semibold">매칭 가능만 보기</span>
            </label>
          </div>
          <div className="flex gap-2">
            {sortOptions.map(opt => (
              <button key={opt} onClick={() => setActiveSort(opt)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${activeSort === opt ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">👷</div>
            <p className="text-gray-500 font-bold text-lg">검색 결과가 없습니다</p>
            <p className="text-gray-400 text-sm mt-1">다른 조건으로 검색해보세요</p>
            <button onClick={() => { setActiveTrade('전체'); setSearchQuery(''); setShowAvailableOnly(false); }}
              className="mt-4 text-blue-600 text-sm underline font-semibold">필터 초기화</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((w) => (
              <Link href={`/workers/${encodeURIComponent(w.name)}`} key={w.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition-all block group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative flex-shrink-0">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all">
                      <Image src={w.img} alt={w.name} fill className="object-cover" />
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${w.available ? 'bg-green-500' : 'bg-gray-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                      <span className="font-extrabold text-gray-900">{w.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${w.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {w.available ? '매칭가능' : '매칭중'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
                      <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">{w.trade}</span>
                      <span>·</span>
                      <Clock size={10} /><span className="font-medium">{w.experience}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <MapPin size={10} /><span>{w.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star size={13} className="text-yellow-400 fill-yellow-400" />
                    <span className="font-extrabold">{w.rating}</span>
                    <span className="text-gray-400 text-xs">({w.reviews})</span>
                  </div>
                  <div className="text-gray-500 text-xs flex items-center gap-1">
                    <CheckCircle size={11} className="text-green-500" />완료 {w.completedJobs}회
                  </div>
                  <div className="text-gray-500 text-xs font-medium">재고용 {w.rehireRate}%</div>
                </div>

                <div className="flex gap-1.5 flex-wrap mb-3">
                  {w.certs.slice(0,2).map((c) => (
                    <span key={c} className="text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100 flex items-center gap-1 font-semibold">
                      <CheckCircle size={9} />{c}
                    </span>
                  ))}
                </div>

                <div className="flex gap-1.5 flex-wrap mb-4">
                  {w.skills.map((s) => (
                    <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">{s}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400">시급 약</span>
                    <span className="text-lg font-extrabold text-gray-900 ml-1">{w.wage}</span>
                  </div>
                  <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors font-bold shadow-sm">제안하기</button>
                </div>
              </Link>
            ))}
          </div>
        )}

        {filtered.length > 0 && (
          <div className="text-center mt-12">
            <button className="border-2 border-gray-200 text-gray-600 px-8 py-3.5 rounded-xl text-sm font-bold hover:border-blue-300 hover:text-blue-600 transition-colors">
              더 많은 기술자 보기
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
