import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Clock, CheckCircle, Share2, Heart, MessageCircle, ChevronRight, Phone } from 'lucide-react';

const portfolioImgs = [
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1582192730841-2a682d7375f9?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=200&fit=crop',
  'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=300&h=200&fit=crop',
];

const history = [
  { site: '자이 아파트 설비 공사', company: '(주)대한건설', period: '2024.12 - 2025.01', rating: 5, review: '꼼꼼하고 책임감 있게 작업해주셨습니다. 다음에도 꼭 함께 하고 싶습니다.' },
  { site: '힐스테이트 기초 공사', company: '현대엔지니어링', period: '2024.10 - 2024.11', rating: 4.9, review: '시간 약속을 잘 지키고 기술력이 뛰어납니다.' },
  { site: '레미안 토목 공사', company: '삼성물산', period: '2024.08 - 2024.09', rating: 5, review: '안전 수칙을 철저히 준수하여 작업해주셨습니다.' },
  { site: '푸르지오 기반 공사', company: '대우건설', period: '2024.06 - 2024.07', rating: 4.8, review: '소통이 원활하고 작업 품질이 우수합니다.' },
];

const recommended = [
  { name: '레미안 소방 설비', location: '서울 송파구 잠실동', wage: '월 38만원', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=60&fit=crop' },
  { name: '롯데캐슬 소방...', location: '서울 강서구 마곡동', wage: '월 36만원', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=80&h=60&fit=crop' },
];

export default function WorkerProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="text-sm text-gray-400 mb-5 flex items-center gap-1">
          <Link href="/" className="hover:text-gray-600">홈</Link>
          <ChevronRight size={14} />
          <Link href="/matching" className="hover:text-gray-600">인력 매칭</Link>
          <ChevronRight size={14} />
          <span className="text-gray-700 font-medium">박민수</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            {/* Profile card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-start gap-5">
                <div className="relative flex-shrink-0">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-blue-100">
                    <Image
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face"
                      alt="박민수"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white shadow-sm" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h1 className="text-xl font-bold text-gray-900">박민수</h1>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full font-semibold">매칭중</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">🏠 소방</span>
                        <span className="flex items-center gap-1"><MapPin size={13} />서울 송파구</span>
                        <span className="flex items-center gap-1"><Clock size={13} />경력 10년</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50"><Share2 size={15} className="text-gray-500" /></button>
                      <button className="p-2 border border-gray-200 rounded-xl hover:bg-red-50 hover:border-red-200"><Heart size={15} className="text-gray-500 hover:text-red-500" /></button>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 mt-3 text-sm flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-bold text-gray-900">5.0</span>
                      <span className="text-gray-400">(156 리뷰)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500">
                      <CheckCircle size={14} className="text-green-500" />
                      <span>작업 완료 <span className="font-semibold text-gray-800">189회</span></span>
                    </div>
                    <div className="text-gray-500">
                      재고용률 <span className="font-semibold text-gray-800">87%</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {['소방설비기사(기계)', '소방설비기사(전기)'].map((c) => (
                      <span key={c} className="text-xs bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full border border-amber-100 font-medium flex items-center gap-1">
                        <CheckCircle size={10} />{c}
                      </span>
                    ))}
                    <span className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-100 font-medium flex items-center gap-1">
                      <CheckCircle size={10} />신원 인증
                    </span>
                  </div>

                  <div className="flex gap-2 mt-2 flex-wrap">
                    {['스프링클러', '소화전', '감지기'].map((s) => (
                      <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="flex border-b border-gray-100">
                {['개요', '포트폴리오 6', '작업 이력', '리뷰'].map((tab, i) => (
                  <button key={tab} className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${i === 1 ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>
                    {tab}
                  </button>
                ))}
              </div>

              {/* Portfolio grid */}
              <div className="p-5">
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {portfolioImgs.map((img, i) => (
                    <div key={i} className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group">
                      <Image src={img} alt={`포트폴리오 ${i+1}`} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">작업 이력</h3>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">총 189건</span>
                </div>
                <div className="space-y-3">
                  {history.map((h) => (
                    <div key={h.site} className="border border-gray-100 rounded-2xl p-4 hover:border-blue-100 hover:bg-blue-50/30 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">{h.site}</h4>
                          <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                            <span>🏢 {h.company}</span>
                            <span>📅 {h.period}</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <span className="text-sm font-bold text-yellow-700">{h.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed bg-gray-50 rounded-lg p-2.5 italic">❝ {h.review} ❞</p>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-3 text-sm text-gray-500 border border-dashed border-gray-200 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-colors">
                  더 보기 ↓
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Pricing */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <div className="mb-5">
                <p className="text-xs text-gray-400 mb-1">시급</p>
                <p className="text-4xl font-bold text-gray-900">48,000<span className="text-lg font-normal text-gray-500"> 원</span></p>
                <p className="text-xs text-gray-400 mt-1">일당 약 384,000원 (8시간 기준)</p>
              </div>

              <div className="space-y-2.5 mb-5">
                <button className="w-full bg-gray-900 hover:bg-blue-700 text-white py-3.5 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-md">
                  ✈ 작업 제안하기
                </button>
                <button className="w-full border border-gray-200 text-gray-700 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={15} />채팅으로 문의
                </button>
                <button className="w-full border border-gray-200 text-gray-700 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <Phone size={15} />전화 문의
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center py-4 border-y border-gray-100 mb-4">
                {[['응답률','100%','text-green-600'],['완료율','100%','text-green-600'],['평균응답','5분','text-gray-900']].map(([label, val, cls]) => (
                  <div key={label} className="bg-gray-50 rounded-xl py-2">
                    <p className={`font-bold text-sm ${cls}`}>{val}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">마지막 활동</span>
                <span className="text-green-600 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />방금 전
                </span>
              </div>
            </div>

            {/* Recommended sites */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <h4 className="font-bold text-gray-900 text-sm mb-4">추천 현장</h4>
              <div className="space-y-3">
                {recommended.map((r) => (
                  <div key={r.name} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="relative w-14 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src={r.img} alt={r.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-800">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.location}</p>
                      <p className="text-xs font-bold text-blue-600">{r.wage}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Register CTA */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=200&fit=crop"
                alt="CTA"
                width={400}
                height={200}
                className="object-cover w-full h-32"
              />
              <div className="absolute inset-0 bg-gray-900/80 flex flex-col items-center justify-center p-4 text-center">
                <p className="font-bold text-white text-sm mb-1">기술자로 등록하세요</p>
                <p className="text-gray-300 text-xs mb-3">새로운 기회를 만나보세요</p>
                <Link href="/register/worker" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-xs font-semibold transition-colors">시작하기</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
