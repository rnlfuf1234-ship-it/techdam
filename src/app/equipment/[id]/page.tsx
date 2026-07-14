import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin, Clock, User, Phone, MessageCircle, Heart, Share2, CheckCircle, ChevronRight } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1627846483597-15d3fad9c2b2?w=800&h=500&fit=crop',
  'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=200&h=130&fit=crop',
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=200&h=130&fit=crop',
  'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=200&h=130&fit=crop',
  'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?w=200&h=130&fit=crop',
];

const similar = [
  { id:2, name:'타워크레인 TC-6013', price:'3,500,000', unit:'원/월', rating:4.9, img:'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=120&h=80&fit=crop' },
  { id:3, name:'두산 D30S-7 지게차', price:'18,000,000', unit:'원', rating:4.6, img:'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=120&h=80&fit=crop' },
];

export default function EquipmentDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="text-sm text-gray-400 mb-5 flex items-center gap-1">
          <Link href="/" className="hover:text-gray-600">홈</Link>
          <ChevronRight size={14} />
          <Link href="/equipment" className="hover:text-gray-600">장비 거래</Link>
          <ChevronRight size={14} />
          <span className="text-gray-700 font-medium">현대 R220LC-9S 굴삭기</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main */}
          <div className="lg:col-span-2 space-y-5">
            {/* Images */}
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
              <div className="relative h-80">
                <Image src={images[0]} alt="굴삭기 메인" fill className="object-cover" priority />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="bg-blue-600 text-white text-xs px-2.5 py-1 rounded-full font-medium">★ 추천</span>
                  <span className="bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full">중고</span>
                </div>
              </div>
              <div className="flex gap-3 p-4 overflow-x-auto">
                {images.slice(1).map((img, i) => (
                  <div key={i} className="relative flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden cursor-pointer ring-2 ring-transparent hover:ring-blue-400 transition-all">
                    <Image src={img} alt={`이미지 ${i+2}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-medium mb-2 inline-block">굴삭기</span>
                  <h1 className="text-2xl font-bold text-gray-900">현대 R220LC-9S 굴삭기</h1>
                </div>
                <div className="flex gap-2">
                  <button className="p-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"><Heart size={17} className="text-gray-500" /></button>
                  <button className="p-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"><Share2 size={17} className="text-gray-500" /></button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-5">
                <span className="flex items-center gap-1.5"><Clock size={14} />2021년식 · 1,200시간</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} />경기 화성시</span>
                <span className="flex items-center gap-1.5"><User size={14} />김철수</span>
                <div className="flex items-center gap-1"><Star size={14} className="text-yellow-400 fill-yellow-400" /><span className="font-semibold text-gray-900">4.8</span></div>
              </div>

              <div className="flex gap-2 flex-wrap mb-6">
                {['저작업시간', '정비완료', '즉시인도', '서류완비'].map(tag => (
                  <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 font-medium">{tag}</span>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-4">장비 상세 정보</h3>
                <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                  {[['제조사','현대건설기계'],['모델명','R220LC-9S'],['연식','2021년'],['작업시간','1,200시간'],['버킷용량','0.9㎥'],['엔진출력','119kW'],['운전중량','22,200kg'],['상태','중고(양호)']].map(([label, val]) => (
                    <div key={label} className="flex gap-3">
                      <span className="text-gray-400 text-sm w-20 flex-shrink-0">{label}</span>
                      <span className="text-gray-900 font-semibold text-sm">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-6">
                <h3 className="font-bold text-gray-900 mb-3">추가 설명</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  2021년식 현대 R220LC-9S 굴삭기입니다. 작업시간 1,200시간으로 매우 적은 편입니다.
                  정기 점검 및 오일류 교환 완료되었으며, 즉시 작업 가능한 상태입니다.
                  버킷 마모 적음, 트랙 50% 이상 잔량, 실린더 누유 없음.
                  직거래 및 탁송 가능합니다. 부담 없이 연락주세요.
                </p>
              </div>
            </div>

            {/* Seller */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">판매자 정보</h3>
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" alt="판매자" fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">김철수</p>
                  <div className="flex items-center gap-3 text-sm text-gray-500 mt-0.5">
                    <div className="flex items-center gap-1"><Star size={12} className="text-yellow-400 fill-yellow-400" /><span className="font-medium">4.8</span></div>
                    <div className="flex items-center gap-1"><CheckCircle size={12} className="text-green-500" />본인인증 완료</div>
                    <span>거래 23회</span>
                  </div>
                </div>
                <button className="text-sm text-blue-600 border border-blue-200 px-4 py-2 rounded-xl hover:bg-blue-50 transition-colors font-medium">프로필 보기</button>
              </div>
            </div>

            {/* Similar */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">비슷한 장비</h3>
              <div className="space-y-3">
                {similar.map(s => (
                  <Link href={`/equipment/${s.id}`} key={s.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={s.img} alt={s.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{s.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star size={11} className="text-yellow-400 fill-yellow-400" />
                        <span className="text-xs text-gray-500">{s.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900 text-sm">{s.price}</p>
                      <p className="text-xs text-gray-400">{s.unit}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm sticky top-20">
              <div className="mb-5">
                <p className="text-xs text-gray-400 mb-1">판매가</p>
                <p className="text-3xl font-bold text-gray-900">85,000,000<span className="text-base font-normal text-gray-500"> 원</span></p>
                <p className="text-xs text-gray-400 mt-1">부가세 별도 · 직거래 가능</p>
              </div>

              <div className="space-y-2.5 mb-5">
                <button className="w-full bg-blue-700 text-white py-3.5 rounded-xl text-sm font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-200">
                  <Phone size={15} />전화 문의하기
                </button>
                <button className="w-full border border-gray-200 text-gray-700 py-3.5 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                  <MessageCircle size={15} />채팅으로 문의
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {[['조회수','1,234회'],['관심','47명'],['등록일','2025.01.15'],['갱신일','2025.06.01']].map(([k,v])=>(
                  <div key={k} className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-400">{k}</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{v}</p>
                  </div>
                ))}
              </div>

              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                <p className="text-xs font-semibold text-amber-800 mb-2">🛡️ 안전거래 안내</p>
                <ul className="text-xs text-amber-700 space-y-1">
                  <li>· 직거래 시 반드시 서류를 확인하세요</li>
                  <li>· 계약서 작성을 강력히 권장합니다</li>
                  <li>· 의심스러운 거래는 신고해주세요</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
