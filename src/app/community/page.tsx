'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ThumbsUp, MessageSquare, Eye, Share2, Plus, TrendingUp, Tag, Award } from 'lucide-react';

const categories = ['전체', '토목', '전기', '소방', '설비', '인테리어', '냉난방'];

const posts = [
  {
    id: 1,
    author: '김철수',
    authorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    badge: '전문가',
    trade: '토목',
    level: '8 기여방',
    time: '5시간 전',
    points: '342P',
    title: '자이 아파트 지하 주차장 배수 시공 관련 질문입니다',
    content: '자이 3공구 배수 시공 시 자문 중입니다. 설계도의 매뉴얼 부분에 의문이 있어서요. 기존 도면으로는 1.5% 경사면에서 약 여유 2%로 조정해도 될까요?',
    likes: 24, comments: 12, views: 156,
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=300&fit=crop',
    tags: ['#배수', '#주차장', '#경사도'],
  },
  {
    id: 2,
    author: '이영희',
    authorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    badge: '회원',
    trade: '전기',
    level: '2 일반부원',
    time: '7시간 전',
    points: null,
    title: '아파트 EV 충전 설비 배선 용량 계산 문의',
    content: '아파트 주차장에 EV 충전기를 자리 20대 설치 계획인데, 간선 용량을 어떻게 산정해야 될까요? 사용률을 고려해서 계산하는 방법 알고 계시면 감사하겠습니다.',
    likes: 18, comments: 8, views: 89,
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=300&fit=crop',
    tags: ['#EV충전', '#전기', '#용량계산'],
  },
  {
    id: 3,
    author: '박민수',
    authorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    badge: '전문가',
    trade: '소방',
    level: '5 기여방',
    time: '1일 전',
    points: '521P',
    title: '스프링클러 헤드 간격 기준 변경 사항 공유',
    content: '2024년부터 스프링클러 헤드 설치 방법이 변경되었습니다. 특히 창고형 매장의 경우 기존 3.7m에서 3.2m로 축소되니 이 점 참고해요.',
    likes: 42, comments: 15, views: 234,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=300&fit=crop',
    tags: ['#스프링클러', '#법규', '#기준변경'],
  },
  {
    id: 4,
    author: '정수진',
    authorImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    badge: '회원',
    trade: '설비',
    level: '3 노하우방',
    time: '2일 전',
    points: null,
    title: '급수 배관 동파 방지 시공 팁 공유합니다',
    content: '겨울철 외부 노출 동파 방지 시공 노하우 공유합니다. 보온재 두께는 최소 25mm 이상, 특히 복합 배관은 50mm 권장입니다.',
    likes: 31, comments: 9, views: 178,
    img: null,
    tags: ['#급수배관', '#동파방지', '#보온'],
  },
  {
    id: 5,
    author: '최동욱',
    authorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face',
    badge: '회원',
    trade: '인테리어',
    level: '2 7P',
    time: '2일 전',
    points: null,
    title: 'VRF 시스템 냉매 배관 시공 주의사항',
    content: 'VRF 멀티 에어컨 설치 시 냉매 배관 시공 주의사항입니다. 특히 배관 길이와 고저차 제한, 분기 박스 위치 선정이 중요합니다.',
    likes: 38, comments: 11, views: 201,
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=300&fit=crop',
    tags: ['#VRF', '#냉매배관', '#에어컨'],
  },
];

const topContributors = [
  { name: '박민수', trade: '소방전문가', points: 28, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&crop=face' },
  { name: '강민지', trade: '기술전문가', points: 24, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face' },
  { name: '김말보', trade: '토목기술자', points: 21, img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face' },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState('board');
  const [activeCategory, setActiveCategory] = useState('전체');

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-44 flex items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1582192730841-2a682d7375f9?w=1600&h=400&fit=crop"
          alt="커뮤니티"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/85 to-blue-950/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 bg-white/10 text-blue-300 text-xs px-3 py-1 rounded-full mb-3 border border-white/10">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />실시간 기술 공유
            </span>
            <h1 className="text-3xl font-bold text-white mb-1">기술자 전용 커뮤니티</h1>
            <p className="text-gray-300 text-sm">현장 기술자들과 실시간으로 소통하고 경험을 공유하세요</p>
          </div>
          <Link href="/community/write" className="hidden md:flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-100 shadow-lg transition-all">
            <Plus size={16} />새글 작성
          </Link>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="flex gap-6 border-b border-gray-200 mb-6">
              {[{key:'board',label:'말하기 게시판'},{key:'realtime',label:'실시간 대화방'}].map(t=>(
                <button key={t.key} onClick={() => setActiveTab(t.key)}
                  className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${activeTab === t.key ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2 flex-wrap mb-6">
              {categories.map((c) => (
                <button key={c} onClick={() => setActiveCategory(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${activeCategory === c ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                  {c}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {posts.map((post) => (
                <Link href={`/community/${post.id}`} key={post.id} className="block bg-white border border-gray-200 rounded-2xl p-5 hover:border-blue-200 hover:shadow-md transition-all">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                      <Image src={post.authorImg} alt={post.author} fill className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-gray-900 text-sm">{post.author}</span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{post.badge}</span>
                        <span className="text-xs text-gray-400">{post.trade} · {post.level}</span>
                        {post.points && <span className="text-xs text-yellow-600 font-semibold bg-yellow-50 px-2 py-0.5 rounded-full">{post.points}</span>}
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{post.time}</p>
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-900 mb-2">{post.title}</h3>

                  {post.img && (
                    <div className="relative h-44 rounded-xl overflow-hidden mb-3">
                      <Image src={post.img} alt={post.title} fill className="object-cover" />
                      <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg">현장 사진</div>
                    </div>
                  )}

                  <p className="text-gray-600 text-sm leading-relaxed mb-3 line-clamp-2">{post.content}</p>

                  <div className="flex gap-2 mb-4 flex-wrap">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-5 text-gray-400 pt-3 border-t border-gray-100">
                    <button className="flex items-center gap-1.5 text-xs hover:text-blue-600 transition-colors" onClick={e => e.preventDefault()}>
                      <ThumbsUp size={13} /><span className="font-medium">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-xs hover:text-blue-600 transition-colors" onClick={e => e.preventDefault()}>
                      <MessageSquare size={13} /><span className="font-medium">{post.comments}</span>
                    </button>
                    <span className="flex items-center gap-1.5 text-xs">
                      <Eye size={13} /><span>{post.views}</span>
                    </span>
                    <button className="flex items-center gap-1.5 text-xs hover:text-blue-600 transition-colors ml-auto" onClick={e => e.preventDefault()}>
                      <Share2 size={13} />
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="border border-blue-200 rounded-2xl p-5 bg-gradient-to-b from-blue-50 to-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                  <TrendingUp size={16} className="text-white" />
                </div>
                <p className="font-bold text-gray-900 text-sm">신뢰도 연동</p>
              </div>
              <p className="text-xs text-gray-600 mb-4 leading-relaxed">커뮤니티 활동이 쌓일수록 매칭 시 우선 노출되고 발주자의 신뢰를 높입니다.</p>
              {[['게시글 작성', '+10P', 'bg-blue-100 text-blue-700'], ['답변 채택', '+20P', 'bg-green-100 text-green-700'], ['좋아요 받기', '+5P', 'bg-yellow-100 text-yellow-700']].map(([action, pt, cls]) => (
                <div key={action} className="flex justify-between items-center py-2 border-b border-blue-100 last:border-0">
                  <span className="text-xs text-gray-600">{action}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${cls}`}>{pt}</span>
                </div>
              ))}
            </div>

            <div className="border border-gray-200 rounded-2xl p-5 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <Tag size={16} className="text-gray-500" />
                <p className="font-bold text-gray-900 text-sm">인기 태그</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['#배수','#전기기술','#스프링클러','#보온','#몰딩','#VRF','#단전','#법규'].map((tag) => (
                  <button key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full hover:bg-blue-100 hover:text-blue-600 transition-colors">{tag}</button>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 rounded-2xl p-5 bg-white">
              <div className="flex items-center gap-2 mb-4">
                <Award size={16} className="text-yellow-500" />
                <p className="font-bold text-gray-900 text-sm">이달의 기여자</p>
              </div>
              {topContributors.map((c, i) => (
                <div key={c.name} className="flex items-center gap-3 py-2.5 border-b border-gray-100 last:border-0">
                  <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
                    <Image src={c.img} alt={c.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                    <p className="text-xs text-gray-400">{c.trade}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-blue-600">{c.points}기</p>
                    <p className="text-xs text-gray-400">#{i+1}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
