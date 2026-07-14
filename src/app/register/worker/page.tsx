'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Wrench, Award, Briefcase, MapPin, FileText, X, Camera, Plus, Trash2 } from 'lucide-react';

const steps = [
  { id: 1, label: '기본 정보', icon: User },
  { id: 2, label: '공종 선택', icon: Wrench },
  { id: 3, label: '자격증', icon: Award },
  { id: 4, label: '경력', icon: Briefcase },
  { id: 5, label: '근무 조건', icon: MapPin },
  { id: 6, label: '자기소개', icon: FileText },
];

const trades = [
  { id: 'civil', label: '토목', icon: '🏗️' },
  { id: 'electric', label: '전기', icon: '⚡' },
  { id: 'fire', label: '소방', icon: '🔥' },
  { id: 'facility', label: '설비', icon: '🔧' },
  { id: 'interior', label: '인테리어', icon: '🏠' },
  { id: 'hvac', label: '냉난방', icon: '❄️' },
];

const regions = ['서울','경기','인천','부산','대구','대전','광주','울산','세종','강원','충북','충남','전북','전남','경북','경남','제주'];

export default function WorkerRegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedTrade, setSelectedTrade] = useState('');
  const [certs, setCerts] = useState([{ name: '', date: '' }]);
  const [careers, setCareers] = useState([{ site: '', period: '', duties: '' }]);
  const [form, setForm] = useState({ name: '', phone: '', email: '', bio: '', wage: '', regions: [] as string[], workType: [] as string[] });

  const next = () => setStep(s => Math.min(s + 1, 6));
  const prev = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">T</div>
          <span className="font-semibold text-gray-900">기술자 등록</span>
        </div>
        <button onClick={() => router.push('/')} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
      </div>

      {/* Step indicator */}
      <div className="bg-white border-b border-gray-100 px-6 py-5">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const isActive = step === s.id;
            const isDone = step > s.id;
            return (
              <div key={s.id} className="flex items-center">
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${isDone ? 'bg-blue-600 border-blue-600' : isActive ? 'bg-blue-700 border-blue-700' : 'bg-white border-gray-300'}`}>
                    <Icon size={16} className={isDone || isActive ? 'text-white' : 'text-gray-400'} />
                  </div>
                  <span className={`text-xs ${isActive ? 'text-blue-700 font-semibold' : isDone ? 'text-blue-600' : 'text-gray-400'}`}>{s.label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-0.5 w-12 mx-2 mb-5 transition-all ${step > s.id ? 'bg-blue-600' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step content */}
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl p-8 shadow-sm">

          {/* Step 1 - 기본정보 */}
          {step === 1 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">기본 정보를 입력해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">기술자님의 기본 정보를 알려주세요</p>
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
                    <User size={36} className="text-gray-400" />
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
                    <Camera size={14} className="text-white" />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { label: '이름', key: 'name', placeholder: '홍길동', required: true },
                  { label: '연락처', key: 'phone', placeholder: '010-1234-5678', required: true },
                  { label: '이메일', key: 'email', placeholder: 'example@email.com', required: true },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {f.label} {f.required && <span className="text-red-500">*</span>}
                    </label>
                    <input
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400"
                      placeholder={f.placeholder}
                      value={(form as any)[f.key]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Step 2 - 공종 선택 */}
          {step === 2 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">공종을 선택해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">주력 공종을 선택하고 세부 분야를 추가해주세요</p>
              <p className="text-sm font-medium text-gray-700 mb-3">주력 공종 <span className="text-red-500">*</span></p>
              <div className="grid grid-cols-3 gap-3">
                {trades.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTrade(t.id)}
                    className={`flex flex-col items-center gap-2 p-6 border-2 rounded-xl transition-all ${selectedTrade === t.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <span className="text-2xl">{t.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{t.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 3 - 자격증 */}
          {step === 3 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">자격증을 등록해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">보유하신 자격증 정보를 입력해주세요</p>
              <div className="space-y-4">
                {certs.map((cert, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">자격증 {i + 1}</span>
                      {certs.length > 1 && (
                        <button onClick={() => setCerts(prev => prev.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                    <div className="space-y-3">
                      <input className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="자격증명 (예: 전기기능사)" value={cert.name} onChange={e => setCerts(prev => prev.map((c,idx) => idx===i ? {...c, name: e.target.value} : c))} />
                      <input type="date" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" value={cert.date} onChange={e => setCerts(prev => prev.map((c,idx) => idx===i ? {...c, date: e.target.value} : c))} />
                      <div className="border-2 border-dashed border-gray-200 rounded-lg h-24 flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-blue-300">
                        <Plus size={20} className="text-gray-400" />
                        <span className="text-xs text-gray-400">자격증 사진 업로드</span>
                      </div>
                    </div>
                  </div>
                ))}
                <button onClick={() => setCerts(prev => [...prev, { name: '', date: '' }])} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 flex items-center justify-center gap-1">
                  <Plus size={16} />자격증 추가
                </button>
              </div>
            </>
          )}

          {/* Step 4 - 경력 */}
          {step === 4 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">경력을 입력해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">근무하신 현장 경력을 알려주세요</p>
              <div className="space-y-4">
                {careers.map((career, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-gray-700">경력 {i + 1}</span>
                      {careers.length > 1 && (
                        <button onClick={() => setCareers(prev => prev.filter((_,idx) => idx !== i))} className="text-red-400 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                    <div className="space-y-3">
                      <input className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="현장명 (예: 서울 강남 아파트 신축 공사)" value={career.site} onChange={e => setCareers(prev => prev.map((c,idx) => idx===i ? {...c, site: e.target.value} : c))} />
                      <input className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" placeholder="근무 기간 (예: 2022.03 - 2023.05)" value={career.period} onChange={e => setCareers(prev => prev.map((c,idx) => idx===i ? {...c, period: e.target.value} : c))} />
                      <textarea className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400 resize-none" rows={3} placeholder="담당 업무" value={career.duties} onChange={e => setCareers(prev => prev.map((c,idx) => idx===i ? {...c, duties: e.target.value} : c))} />
                    </div>
                  </div>
                ))}
                <button onClick={() => setCareers(prev => [...prev, { site: '', period: '', duties: '' }])} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-500 hover:border-blue-300 hover:text-blue-500 flex items-center justify-center gap-1">
                  <Plus size={16} />경력 추가
                </button>
              </div>
            </>
          )}

          {/* Step 5 - 근무 조건 */}
          {step === 5 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">근무 조건을 설정해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">희망하시는 근무 조건을 알려주세요</p>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">희망 시급 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400 pr-10" placeholder="30,000" value={form.wage} onChange={e => setForm(prev => ({ ...prev, wage: e.target.value }))} />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">원/시간</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">근무 가능 지역 <span className="text-red-500">*</span></label>
                  <div className="flex flex-wrap gap-2">
                    {regions.map((r) => (
                      <button key={r} onClick={() => setForm(prev => ({ ...prev, regions: prev.regions.includes(r) ? prev.regions.filter(x => x !== r) : [...prev.regions, r] }))}
                        className={`px-3 py-1.5 rounded-lg text-sm border transition-colors ${form.regions.includes(r) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">근무 형태</label>
                  <div className="flex gap-3">
                    {['일용직', '단기계약', '장기계약', '정규직'].map((wt) => (
                      <button key={wt} onClick={() => setForm(prev => ({ ...prev, workType: prev.workType.includes(wt) ? prev.workType.filter(x => x !== wt) : [...prev.workType, wt] }))}
                        className={`px-4 py-2 rounded-lg text-sm border transition-colors ${form.workType.includes(wt) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'}`}>
                        {wt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 6 - 자기소개 */}
          {step === 6 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mb-1">자기소개를 작성해주세요</h2>
              <p className="text-gray-500 text-sm mb-8">발주자에게 나를 소개하는 글을 작성해주세요</p>
              <div className="space-y-4">
                <textarea
                  className="w-full border border-gray-200 rounded-xl px-4 py-4 text-sm focus:outline-none focus:border-blue-400 resize-none"
                  rows={8}
                  placeholder="현장 경험, 강점, 작업 스타일 등을 자유롭게 작성해주세요.&#10;&#10;예) 10년간 소방 설비 분야에서 다양한 현장 경험을 쌓았습니다. 납기 준수와 안전을 최우선으로 생각하며 작업합니다..."
                  value={form.bio}
                  onChange={e => setForm(prev => ({ ...prev, bio: e.target.value }))}
                />
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-xs text-blue-700 font-medium mb-2">작성 팁</p>
                  <ul className="text-xs text-blue-600 space-y-1 list-disc list-inside">
                    <li>주요 현장 경험과 담당 업무를 구체적으로 작성하세요</li>
                    <li>본인의 강점과 특기 사항을 강조하세요</li>
                    <li>작업 스타일과 가치관을 표현하면 매칭 확률이 높아집니다</li>
                  </ul>
                </div>
              </div>
            </>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">
            <button onClick={prev} disabled={step === 1}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${step === 1 ? 'text-gray-300 border-gray-200 cursor-not-allowed' : 'text-gray-600 border-gray-300 hover:bg-gray-50'}`}>
              ← 이전
            </button>
            {step < 6 ? (
              <button onClick={next} className="flex items-center gap-2 bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800">
                다음 →
              </button>
            ) : (
              <button onClick={() => router.push('/')} className="flex items-center gap-2 bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-800">
                등록 완료
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
