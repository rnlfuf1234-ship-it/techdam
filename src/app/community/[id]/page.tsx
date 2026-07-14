import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { ThumbsUp, MessageSquare, Eye, Share2, ChevronRight, Send } from 'lucide-react';

const comments = [
  { author:'이영희', img:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face', badge:'전문가', time:'4시간 전', content:'기존 도면 1.5% 기준에서 2%로 높이는 건 사실 문제없습니다. 오히려 배수 효율이 좋아질 수 있어요. 다만 설계 변경 승인은 받으셔야 해요.', likes:12 },
  { author:'박민수', img:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face', badge:'전문가', time:'3시간 전', content:'저도 비슷한 경험 있는데요, 경사도 변경 시 배수구 위치도 함께 검토하셔야 합니다. 집수정 용량도 다시 계산해보시길 권장드려요.', likes:8 },
  { author:'최동욱', img:'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=60&h=60&fit=crop&crop=face', badge:'회원', time:'2시간 전', content:'현장 설계사무소에 바로 문의하시는게 가장 빠를 것 같아요. 법적으로 설계 변경 승인 없이 임의 시공하면 나중에 문제될 수 있습니다.', likes:5 },
];

export default function PostDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <nav className="text-sm text-gray-400 mb-5 flex items-center gap-1">
          <Link href="/" className="hover:text-gray-600">홈</Link>
          <ChevronRight size={14} />
          <Link href="/community" className="hover:text-gray-600">커뮤니티</Link>
          <ChevronRight size={14} />
          <span className="text-gray-700 font-medium truncate">자이 아파트 지하 주차장 배수 시공...</span>
        </nav>

        {/* Post */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-5">
          <div className="flex items-start gap-4 mb-5">
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
              <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" alt="김철수" fill className="object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-gray-900">김철수</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">전문가</span>
                <span className="text-xs text-gray-400">토목 · 8 기여방</span>
                <span className="text-xs text-yellow-600 font-semibold bg-yellow-50 px-2 py-0.5 rounded-full">342P</span>
              </div>
              <p className="text-xs text-gray-400">5시간 전 · 조회 156</p>
            </div>
          </div>

          <h1 className="text-xl font-bold text-gray-900 mb-4">자이 아파트 지하 주차장 배수 시공 관련 질문입니다</h1>

          <div className="relative h-64 rounded-2xl overflow-hidden mb-5">
            <Image
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=400&fit=crop"
              alt="현장 사진"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">현장 사진</div>
          </div>

          <div className="prose text-sm text-gray-700 leading-relaxed mb-5 space-y-3">
            <p>자이 3공구 배수 시공 시 자문 중입니다. 설계도의 매뉴얼 부분에 의문이 있어서요.</p>
            <p>기존 도면으로는 1.5% 경사면에서 약 여유 2%로 조정해도 될까요? 현장 상황상 1.5%로는 배수 효율이 부족할 것 같아서 고민 중입니다.</p>
            <p>시공 경험 있으신 분들의 의견을 듣고 싶습니다. 특히 지하 주차장 특성상 우수 배수 처리가 중요한데, 법적 기준도 함께 알려주시면 감사하겠습니다.</p>
          </div>

          <div className="flex gap-2 mb-5 flex-wrap">
            {['#배수', '#주차장', '#경사도', '#시공'].map((tag) => (
              <span key={tag} className="text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">{tag}</span>
            ))}
          </div>

          <div className="flex items-center gap-5 pt-4 border-t border-gray-100">
            <button className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors bg-gray-50 hover:bg-blue-50 px-4 py-2 rounded-xl">
              <ThumbsUp size={15} /><span className="font-medium">24</span>
            </button>
            <span className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-4 py-2 rounded-xl">
              <MessageSquare size={15} /><span>{comments.length}</span>
            </span>
            <span className="flex items-center gap-2 text-sm text-gray-400">
              <Eye size={15} />156
            </span>
            <button className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors">
              <Share2 size={15} />공유
            </button>
          </div>
        </div>

        {/* Comments */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-5">
          <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
            댓글 <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">{comments.length}</span>
          </h3>

          <div className="space-y-5">
            {comments.map((c, i) => (
              <div key={i} className="flex gap-4">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image src={c.img} alt={c.author} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-900 text-sm">{c.author}</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{c.badge}</span>
                    <span className="text-xs text-gray-400">{c.time}</span>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 leading-relaxed mb-2">{c.content}</div>
                  <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-600 transition-colors">
                    <ThumbsUp size={11} />{c.likes}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Write comment */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
          <h4 className="font-semibold text-gray-900 text-sm mb-3">댓글 작성</h4>
          <div className="flex gap-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center">
              <span className="text-gray-400 text-xs">나</span>
            </div>
            <div className="flex-1">
              <textarea
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-400 resize-none"
                rows={3}
                placeholder="현장 경험이나 의견을 공유해주세요..."
              />
              <div className="flex justify-end mt-2">
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-colors">
                  <Send size={14} />등록
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
