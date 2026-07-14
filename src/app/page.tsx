'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Search, MapPin, Star, ChevronRight, Shield, Award, BarChart3, CheckCircle } from 'lucide-react';

const NaverMap = dynamic(() => import('@/components/NaverMap'), { ssr: false });

const stats = [
  { value: '1,247', label: '활성 기술자' },
  { value: '856', label: '이번 달 매칭' },
  { value: '98.7%', label: '매칭 성공률' },
  { value: '4.9', label: '평균 평점' },
];

const categories = [
  { label: '전체', icon: '🔲' },
  { label: '토목', icon: '🏗️' },
  { label: '전기', icon: '⚡' },
  { label: '소방', icon: '🔥' },
  { label: '설비', icon: '🔧' },
  { label: '인테리어', icon: '🏠' },
  { label: '냉난방', icon: '❄️' },
];

const sites = [
  { name: '자이 아파트 설비 공사', location: '서울 송파구', headcount: 3, wage: '35만원', status: '긴급', trade: '소방', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=120&fit=crop' },
  { name: '힐스테이트 전기 배선', location: '서울 서초구', headcount: 2, wage: '32만원', status: '무료AS', trade: '전기', img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=200&h=120&fit=crop' },
  { name: '레미안 소방 설비', location: '서울 강남구', headcount: 2, wage: '38만원', status: '긴급', trade: '소방', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=120&fit=crop' },
  { name: '푸르지오 토목 공사', location: '경기 성남시', headcount: 4, wage: '30만원', status: '모집중', trade: '토목', img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=200&h=120&fit=crop' },
];

const workers = [
  { name: '김철수', trade: '토목', experience: '경력 8년', location: '서울 강남구', rating: 4.9, reviews: 127, wage: '4.5만원', certs: ['토목기사', '건설안전기사'], img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
  { name: '이영희', trade: '전기', experience: '경력 6년', location: '서울 서초구', rating: 4.8, reviews: 98, wage: '4.2만원', certs: ['전기기사', '전공공사'], img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
  { name: '박민수', trade: '소방', experience: '경력 10년', location: '서울 송파구', rating: 5.0, reviews: 156, wage: '4.8만원', certs: ['소방설비기사'], img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
];

const whyItems = [
  { icon: Shield, title: '검증된 기술자', desc: '자격증, 경력, 후기 점수로 엄격히 인증된 기술자만 등록 가능한 신뢰할 수 있는 기술자 매칭' },
  { icon: MapPin, title: 'GPS 기반 배칭', desc: '현장 인근으로 이동 출퇴근 기술자들에게 실시간으로 빠른 매칭 가능' },
  { icon: Award, title: '숙련 기술자 중심', desc: '단순 노동이 아닌 토목, 전기, 소방 등 건설 현장 전문 기술자 매칭' },
  { icon: BarChart3, title: '경력 데이터 축적', desc: '작업 이력과 커뮤니티 활동이 쌓일수록 신뢰도가 높아지는 시스템' },
];

export default function Home() {
  const [activeTrade, setActiveTrade] = useState('전체');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchTrade, setSearchTrade] = useState('토목');
  const [searchCount, setSearchCount] = useState('3');

  const filteredSites = activeTrade === '전체' ? sites : sites.filter(s => s.trade === activeTrade);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-[580px] flex items-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&h=900&fit=crop" alt="건설 현장" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/92 via-gray-900/75 to-blue-950/55" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-white/10">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />실시간 매칭 시스템
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5 tracking-tight">
              검증된 기술자를<br />
              <span className="text-blue-400">가장 빠르게</span> 매칭합니다
            </h1>
            <p className="text-gray-300 text-base mb-8 leading-relaxed">
              자격증, 경력, 후기 점수로 인증된 숙련 기술자를<br />
              GPS 기반으로 현장 인근에서 실시간 매칭하세요.
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link href="/matching" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold text-sm shadow-lg shadow-blue-900/30 transition-all">
                <Search size={16} />기술자 찾기
              </Link>
              <Link href="/register/worker" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold text-sm border border-white/20 transition-all">
                기술자 등록
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-extrabold text-blue-700">{s.value}</div>
                <div className="text-gray-500 text-sm mt-1 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 실시간 현장 모집 */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">실시간 현장 모집</h2>
              <p className="text-gray-500 text-sm mt-1">지도에서 현장을 선택하고 바로 지원하세요</p>
            </div>
            <Link href="/matching" className="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
              전체보기 <ChevronRight size={16} />
            </Link>
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 flex-wrap mb-6">
            {categories.map((c) => (
              <button
                key={c.label}
                onClick={() => setActiveTrade(c.label)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  activeTrade === c.label
                    ? 'bg-gray-900 text-white border-gray-900 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                }`}
              >
                <span>{c.icon}</span>{c.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Naver Map */}
            <div className="lg:col-span-2 rounded-2xl overflow-hidden h-80 shadow-md">
              <NaverMap selectedTrade={activeTrade} />
            </div>

            {/* Right panel */}
            <div className="flex flex-col gap-3">
              <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm">
                <p className="text-sm font-bold text-blue-600 mb-3">⚡ 빠른 매칭 요청</p>
                <div className="space-y-2.5 mb-4">
                  <input
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 font-medium"
                    placeholder="현장 위치 (예: 서울 강남구)"
                    value={searchLocation}
                    onChange={e => setSearchLocation(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <select
                      className="flex-1 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 font-medium"
                      value={searchTrade}
                      onChange={e => setSearchTrade(e.target.value)}
                    >
                      <option>토목</option><option>전기</option><option>소방</option>
                      <option>설비</option><option>인테리어</option><option>냉난방</option>
                    </select>
                    <input
                      className="w-20 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 text-center font-medium"
                      placeholder="인원"
                      value={searchCount}
                      onChange={e => setSearchCount(e.target.value)}
                    />
                  </div>
                </div>
                <Link
                  href={`/matching?location=${encodeURIComponent(searchLocation)}&trade=${searchTrade}&count=${searchCount}`}
                  className="block w-full bg-gray-900 hover:bg-blue-700 text-white py-3 rounded-xl text-sm font-bold text-center transition-colors"
                >
                  기술자 찾기
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link href="/equipment" className="bg-white rounded-2xl p-4 border border-gray-200 text-center hover:border-blue-300 hover:shadow-sm transition-all">
                  <div className="text-2xl mb-1.5">🔧</div>
                  <div className="text-sm font-bold text-gray-700">장비 거래</div>
                  <div className="text-xs text-gray-400 mt-0.5">중고 장비 시세</div>
                </Link>
                <Link href="/community" className="bg-white rounded-2xl p-4 border border-gray-200 text-center hover:border-blue-300 hover:shadow-sm transition-all">
                  <div className="text-2xl mb-1.5">💬</div>
                  <div className="text-sm font-bold text-gray-700">커뮤니티</div>
                  <div className="text-xs text-gray-400 mt-0.5">기술자 소통</div>
                </Link>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-5 text-white">
                <p className="font-bold text-sm mb-1">기술자로 등록하세요</p>
                <p className="text-gray-400 text-xs mb-3 leading-relaxed">경력 인정으로 새로운 기회를 만나보세요</p>
                <Link href="/register/worker" className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2.5 rounded-xl text-sm font-bold transition-colors">시작하기</Link>
              </div>
            </div>
          </div>

          {/* Site cards */}
          <div className="flex gap-4 mt-5 overflow-x-auto pb-2">
            {filteredSites.map((s) => (
              <div key={s.name} className="flex-shrink-0 bg-white rounded-2xl border border-gray-200 overflow-hidden w-56 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer">
                <div className="relative h-24">
                  <Image src={s.img} alt={s.name} fill className="object-cover" />
                  <span className={`absolute top-2 left-2 text-xs px-2.5 py-1 rounded-full font-bold text-white shadow-md ${s.status === '긴급' ? 'bg-red-500' : 'bg-blue-500'}`}>{s.status}</span>
                </div>
                <div className="p-3">
                  <p className="text-sm font-bold text-gray-800 mb-1 truncate">{s.name}</p>
                  <p className="text-xs text-gray-400 flex items-center gap-1"><MapPin size={10} />{s.location}</p>
                  <p className="text-xs text-gray-500 mt-1">{s.headcount}명 모집 · 일 <span className="font-bold text-blue-600">{s.wage}</span></p>
                </div>
              </div>
            ))}
            {filteredSites.length === 0 && (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 px-8 py-6 text-center text-gray-400 text-sm">
                해당 공종의 현장이 없습니다
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 인기 기술자 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-extrabold text-gray-900">인기 기술자</h2>
            <Link href="/matching" className="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">전체보기 <ChevronRight size={16} /></Link>
          </div>
          <p className="text-gray-500 text-sm mb-8">높은 평점과 풍부한 경력의 검증된 기술자</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {workers.map((w) => (
              <Link href={`/workers/${encodeURIComponent(w.name)}`} key={w.name} className="border border-gray-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg transition-all block group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 ring-2 ring-gray-100 group-hover:ring-blue-200 transition-all">
                    <Image src={w.img} alt={w.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-extrabold text-gray-900">{w.name}</span>
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">{w.trade}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span>{w.experience}</span><span>·</span><MapPin size={10} /><span>{w.location}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Star size={13} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-bold">{w.rating}</span>
                      <span className="text-xs text-gray-400">({w.reviews}개 리뷰)</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1.5 flex-wrap mb-4">
                  {w.certs.map((c) => (
                    <span key={c} className="flex items-center gap-1 text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100 font-medium">
                      <CheckCircle size={10} />{c}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-xs text-gray-400">시급 약</span>
                    <span className="text-base font-extrabold text-gray-900 ml-1">{w.wage}</span>
                  </div>
                  <button className="text-xs bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors font-bold">제안하기</button>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">왜 호원건설인가요?</h2>
            <p className="text-gray-500 text-sm">기존 인력 앱과 다른 숙련 기술자 중심 매칭</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {whyItems.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-blue-600" />
                </div>
                <h3 className="font-extrabold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&h=600&fit=crop" alt="CTA" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800/95 to-blue-900/95" />
        <div className="relative max-w-2xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-extrabold mb-3">지금 바로 시작하세요</h2>
          <p className="text-blue-200 mb-10 font-medium">검증된 기술자와 함께 프로젝트를 성공으로 이끄세요</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register/worker" className="bg-white text-blue-700 px-7 py-3.5 rounded-xl font-extrabold text-sm hover:bg-blue-50 transition-colors shadow-lg">기술자 등록하기</Link>
            <Link href="/matching" className="border-2 border-white/50 text-white px-7 py-3.5 rounded-xl font-extrabold text-sm hover:bg-white/10 transition-colors">현장 둘러보기</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
