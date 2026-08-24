import React, { useState, useRef } from 'react';
import { 
  X, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  RotateCcw, 
  FileText, 
  User, 
  Link as LinkIcon, 
  Check, 
  Sparkles, 
  ExternalLink,
  Upload,
  Image as ImageIcon,
  Camera,
  MessageSquareQuote,
  Linkedin,
  Star,
  ShieldCheck,
  Eye,
  Wand2,
  Loader2,
  Laptop,
  GraduationCap,
  Layers,
  Play,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Crop
} from 'lucide-react';
import { UserProfile, WorkItem, ReviewItem, PortfolioMode } from '../types';

interface PortfolioEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  works: WorkItem[];
  reviews: ReviewItem[];
  onUpdateProfile: (updated: UserProfile) => void;
  onAddWork: (work: WorkItem) => void;
  onUpdateWork: (work: WorkItem) => void;
  onDeleteWork: (id: string) => void;
  onAddReview: (review: Omit<ReviewItem, 'id' | 'date'>) => void;
  onDeleteReview: (id: string) => void;
  onResetToDefaults: () => void;
  onSwitchMode?: (mode: PortfolioMode) => void;
  onOpenChangePhoto?: (target?: 'hero' | 'about') => void;
}

export const PortfolioEditorModal: React.FC<PortfolioEditorModalProps> = ({
  isOpen,
  onClose,
  profile,
  works,
  reviews,
  onUpdateProfile,
  onAddWork,
  onUpdateWork,
  onDeleteWork,
  onAddReview,
  onDeleteReview,
  onResetToDefaults,
  onSwitchMode,
  onOpenChangePhoto
}) => {
  const [activeTab, setActiveTab] = useState<'works' | 'profile' | 'links' | 'reviews'>('works');
  
  // Work Form State
  const [editingWorkId, setEditingWorkId] = useState<string | null>(null);
  const [workTitle, setWorkTitle] = useState('');
  const [workCategory, setWorkCategory] = useState<WorkItem['category']>('journalism');
  const [workPlatform, setWorkPlatform] = useState('');
  const [workUrl, setWorkUrl] = useState('');
  const [workDate, setWorkDate] = useState('');
  const [workExcerpt, setWorkExcerpt] = useState('');
  const [workDescription, setWorkDescription] = useState('');
  const [workImage, setWorkImage] = useState('');
  const [workTags, setWorkTags] = useState('');
  const [workTakeaways, setWorkTakeaways] = useState('');
  const [workFormat, setWorkFormat] = useState<WorkItem['format']>('article');
  const [workDuration, setWorkDuration] = useState('');
  const [workFeatured, setWorkFeatured] = useState(false);

  // AI Generator States
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccessMessage, setAiSuccessMessage] = useState<string | null>(null);
  const [aiRawContext, setAiRawContext] = useState('');
  const [aiTone, setAiTone] = useState<'journalistic' | 'academic' | 'compelling' | 'technical'>('journalistic');
  const [showAiContextBox, setShowAiContextBox] = useState(false);

  // Profile Form State
  const [profileForm, setProfileForm] = useState<UserProfile>(profile);
  const [saveNotification, setSaveNotification] = useState(false);
  const [copiedEmployerLink, setCopiedEmployerLink] = useState(false);
  const profileFileInputRef = useRef<HTMLInputElement>(null);
  const aboutFileInputRef = useRef<HTMLInputElement>(null);

  // Keep profileForm in sync with parent profile prop when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setProfileForm(profile);
    }
  }, [isOpen, profile]);

  const handleCopyEmployerLink = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('mode', 'employer');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url.toString());
      setCopiedEmployerLink(true);
      setTimeout(() => setCopiedEmployerLink(false), 2500);
    }
  };

  // Review Form State
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('');
  const [newReviewOrg, setNewReviewOrg] = useState('');
  const [newReviewLinkedInUrl, setNewReviewLinkedInUrl] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewScreenshot, setNewReviewScreenshot] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewBadge, setNewReviewBadge] = useState('LinkedIn Recommendation');
  const [isUploadingReviewImg, setIsUploadingReviewImg] = useState(false);
  const reviewFileInputRef = useRef<HTMLInputElement>(null);

  const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const rawDataUrl = event.target?.result as string;
        if (!rawDataUrl) return;

        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round((height * MAX_WIDTH) / width);
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round((width * MAX_HEIGHT) / height);
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimized = canvas.toDataURL('image/jpeg', 0.90);
            setProfileForm(prev => ({ ...prev, avatarUrl: optimized }));
          } else {
            setProfileForm(prev => ({ ...prev, avatarUrl: rawDataUrl }));
          }
        };
        img.onerror = () => {
          setProfileForm(prev => ({ ...prev, avatarUrl: rawDataUrl }));
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAboutPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const rawDataUrl = event.target?.result as string;
        if (!rawDataUrl) return;

        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 1200;
          const MAX_HEIGHT = 1200;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height = Math.round((height * MAX_WIDTH) / width);
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width = Math.round((width * MAX_HEIGHT) / height);
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const optimized = canvas.toDataURL('image/jpeg', 0.90);
            setProfileForm(prev => ({ ...prev, aboutImageUrl: optimized }));
          } else {
            setProfileForm(prev => ({ ...prev, aboutImageUrl: rawDataUrl }));
          }
        };
        img.onerror = () => {
          setProfileForm(prev => ({ ...prev, aboutImageUrl: rawDataUrl }));
        };
        img.src = rawDataUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  const handleStartAdd = () => {
    setEditingWorkId('new');
    setWorkTitle('');
    setWorkCategory('journalism');
    setWorkPlatform('The Hans India');
    setWorkUrl('');
    setWorkDate('Recent');
    setWorkExcerpt('');
    setWorkDescription('');
    setWorkImage('https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop');
    setWorkTags('Journalism, Reporting');
    setWorkTakeaways('');
    setWorkFormat('article');
    setWorkDuration('3 min read');
    setWorkFeatured(false);
    setAiRawContext('');
    setAiError(null);
    setAiSuccessMessage(null);
  };

  const handleSelectFormatPreset = (format: NonNullable<WorkItem['format']>) => {
    setWorkFormat(format);
    switch (format) {
      case 'app':
        setWorkCategory('apps');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Interactive Web Application');
        if (!workDuration) setWorkDuration('Interactive Web App');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('DigitalApp, WebTool, Interactive, Tech');
        if (!workImage || workImage.includes('photo-1504711434969')) setWorkImage('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop');
        break;
      case 'research':
        setWorkCategory('research');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Academic Research / IIMC Dhenkanal');
        if (!workDuration) setWorkDuration('Research Paper');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('AcademicResearch, FieldStudy, MediaEthics');
        if (!workImage || workImage.includes('photo-1504711434969')) setWorkImage('https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop');
        break;
      case 'case_study':
        setWorkCategory('journalism');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Field Case Study');
        if (!workDuration) setWorkDuration('6 min read');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('CaseStudy, Investigation, Analysis');
        break;
      case 'essay':
        setWorkCategory('substack');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Substack');
        if (!workDuration) setWorkDuration('5 min read');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('Essay, Commentary, Culture');
        if (!workImage || workImage.includes('photo-1504711434969')) setWorkImage('https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop');
        break;
      case 'carousel':
        setWorkCategory('instagram');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Instagram / The Lit Scroll');
        if (!workDuration) setWorkDuration('10-Slide Carousel');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('Instagram, VisualNews, Carousel');
        break;
      case 'reel':
        setWorkCategory('journalism');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Instagram Video / PTC');
        if (!workDuration) setWorkDuration('90s PTC Reel');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('VideoJournalism, PTC, GroundReport');
        break;
      case 'campaign':
        setWorkCategory('communications');
        if (!workPlatform || workPlatform === 'The Hans India') setWorkPlatform('Communications & PR');
        if (!workDuration) setWorkDuration('Campaign Project');
        if (!workTags || workTags === 'Journalism, Reporting') setWorkTags('Communications, Strategy, PR');
        break;
      default:
        setWorkCategory('journalism');
        if (!workPlatform) setWorkPlatform('The Hans India');
        if (!workDuration) setWorkDuration('4 min read');
        if (!workTags) setWorkTags('Journalism, Reporting, Bylines');
        break;
    }
  };

  const handleStartEdit = (work: WorkItem) => {
    setEditingWorkId(work.id);
    setWorkTitle(work.title);
    setWorkCategory(work.category);
    setWorkPlatform(work.publicationOrPlatform);
    setWorkUrl(work.url);
    setWorkDate(work.date);
    setWorkExcerpt(work.excerpt);
    setWorkDescription(work.fullDescription || '');
    setWorkImage(work.imageUrl || '');
    setWorkTags(work.tags.join(', '));
    setWorkTakeaways(work.keyTakeaways ? work.keyTakeaways.join('\n') : '');
    setWorkFormat(work.format || 'article');
    setWorkDuration(work.readTimeOrDuration || '');
    setWorkFeatured(!!work.isFeatured);
    setAiRawContext('');
    setAiError(null);
    setAiSuccessMessage(null);
  };

  const handleAIGenerate = async (actionType: 'generate_all' | 'enhance_existing' | 'generate_lead' | 'generate_overview' = 'generate_all') => {
    if (!workTitle.trim() && !aiRawContext.trim() && !workUrl.trim()) {
      setAiError('Please enter at least a Title/Headline, URL, or brief rough notes so Gemini AI can generate the content.');
      return;
    }

    setIsGeneratingAI(true);
    setAiError(null);
    setAiSuccessMessage(null);

    try {
      const response = await fetch('/api/ai/generate-portfolio-entry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: workTitle,
          url: workUrl,
          typeOrFormat: workFormat,
          category: workCategory,
          publicationOrPlatform: workPlatform,
          rawContentOrNotes: aiRawContext || (actionType === 'enhance_existing' ? `Current Lead: ${workExcerpt}\n\nCurrent Overview: ${workDescription}` : ''),
          tone: aiTone,
          action: actionType
        })
      });

      const resData = await response.json();
      if (!response.ok || resData.error) {
        throw new Error(resData.error || 'Failed to generate content with AI');
      }

      if (resData.data) {
        const { excerpt, fullDescription, keyTakeaways, tags, suggestedReadTimeOrDuration } = resData.data;
        if (excerpt) setWorkExcerpt(excerpt);
        if (fullDescription) setWorkDescription(fullDescription);
        if (Array.isArray(keyTakeaways) && keyTakeaways.length > 0) {
          setWorkTakeaways(keyTakeaways.join('\n'));
        }
        if (Array.isArray(tags) && tags.length > 0) {
          setWorkTags(tags.join(', '));
        }
        if (suggestedReadTimeOrDuration && (!workDuration || workDuration === '3 min read')) {
          setWorkDuration(suggestedReadTimeOrDuration);
        }
        setAiSuccessMessage('✨ AI auto-generated overview, lead summary, key takeaways & tags!');
      }
    } catch (err: any) {
      console.error('AI Generation error:', err);
      setAiError(err.message || 'Unable to connect to AI server. Please try again.');
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSaveWork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workTitle.trim() || !workUrl.trim()) return;

    const tagsArray = workTags.split(',').map(t => t.trim()).filter(Boolean);
    const takeawaysArray = workTakeaways.split('\n').map(t => t.trim()).filter(Boolean);

    const workData: WorkItem = {
      id: editingWorkId === 'new' ? `custom-${Date.now()}` : (editingWorkId || `work-${Date.now()}`),
      title: workTitle.trim(),
      category: workCategory,
      publicationOrPlatform: workPlatform.trim() || 'Published Source',
      url: workUrl.trim(),
      date: workDate.trim() || 'Published',
      excerpt: workExcerpt.trim(),
      fullDescription: workDescription.trim(),
      tags: tagsArray.length > 0 ? tagsArray : ['News'],
      keyTakeaways: takeawaysArray,
      imageUrl: workImage.trim() || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop',
      format: workFormat,
      readTimeOrDuration: workDuration.trim(),
      isFeatured: workFeatured
    };

    if (editingWorkId === 'new') {
      onAddWork(workData);
    } else {
      onUpdateWork(workData);
    }

    setEditingWorkId(null);
    triggerSaveAlert();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(profileForm);
    triggerSaveAlert();
  };

  const triggerSaveAlert = () => {
    setSaveNotification(true);
    setTimeout(() => setSaveNotification(false), 2500);
  };

  return (
    <div 
      id="portfolio-editor-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in"
      onClick={onClose}
    >
      <div 
        id="portfolio-editor-modal-content"
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#141414] border border-white/20 shadow-2xl text-white flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[#141414]/95 backdrop-blur-md px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#d9823e]/20 text-[#d9823e]">
              <Edit3 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg sm:text-xl font-bold text-white">
                Portfolio Management & Editor
              </h2>
              <p className="text-xs text-zinc-400">
                Add, edit your published work, picture, bio, and social redirects
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {saveNotification && (
              <span className="px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 text-xs font-bold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Saved Live!
              </span>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-white/10 overflow-x-auto">
          <button
            onClick={() => { setActiveTab('works'); setEditingWorkId(null); }}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'works'
                ? 'border-[#d9823e] text-[#d9823e]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Manage Works & Bylines ({works.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'profile'
                ? 'border-[#d9823e] text-[#d9823e]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Bio & Profile Picture</span>
          </button>

          <button
            onClick={() => setActiveTab('links')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'links'
                ? 'border-[#d9823e] text-[#d9823e]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-4 h-4" />
            <span>Socials, Substack & Resume</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-colors ${
              activeTab === 'reviews'
                ? 'border-[#d9823e] text-[#d9823e]'
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4" />
            <span>Reviews & LinkedIn Screenshots ({reviews.length})</span>
          </button>
        </div>

        {/* Tab 1: Works & Bylines */}
        {activeTab === 'works' && (
          <div className="p-6 space-y-6">
            
            {!editingWorkId ? (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-zinc-400 font-medium">
                    Select any work to modify details, tags, or outbound redirect URL:
                  </span>
                  <button
                    id="editor-add-work-btn"
                    onClick={handleStartAdd}
                    className="px-4 py-2 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs flex items-center gap-1.5 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Work / Byline</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {works.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-zinc-900/90 border border-white/10 hover:border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <img
                          src={item.imageUrl || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop"}
                          alt={item.title}
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="overflow-hidden">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#d9823e]">
                              {item.publicationOrPlatform}
                            </span>
                            <span className="text-[10px] text-zinc-500 font-mono">
                              ({item.category})
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-white truncate max-w-md">
                            {item.title}
                          </h4>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-zinc-400 hover:text-[#d9823e] truncate flex items-center gap-1"
                          >
                            <span className="truncate">{item.url}</span>
                            <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() => handleStartEdit(item)}
                          className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold flex items-center gap-1"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-[#d9823e]" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => onDeleteWork(item.id)}
                          className="p-1.5 rounded-lg bg-zinc-800 hover:bg-red-950 text-zinc-400 hover:text-red-400"
                          title="Delete work"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              /* Work Edit / Create Form */
              <form onSubmit={handleSaveWork} className="space-y-5 text-xs">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">
                      {editingWorkId === 'new' ? 'Add New Portfolio Entry' : 'Edit Portfolio Entry'}
                    </h3>
                    <p className="text-zinc-400 text-[11px] mt-0.5">
                      Articles, interactive apps, academic research, case studies, reels, or essays.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingWorkId(null)}
                    className="px-3 py-1 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                {/* 1. Quick Entry Type Selector (Preset chips) */}
                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-2">
                    Entry Type & Format Preset:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('article')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'article'
                          ? 'bg-[#d9823e]/20 border-[#d9823e] text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <BookOpen className={`w-4 h-4 shrink-0 ${workFormat === 'article' ? 'text-[#d9823e]' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Byline Article</div>
                        <div className="text-[9px] text-zinc-500">News reportage</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('app')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'app'
                          ? 'bg-emerald-950/40 border-emerald-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <Laptop className={`w-4 h-4 shrink-0 ${workFormat === 'app' ? 'text-emerald-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Interactive App</div>
                        <div className="text-[9px] text-zinc-500">Web tool & software</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('research')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'research'
                          ? 'bg-indigo-950/40 border-indigo-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <GraduationCap className={`w-4 h-4 shrink-0 ${workFormat === 'research' ? 'text-indigo-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Academic Research</div>
                        <div className="text-[9px] text-zinc-500">Paper & whitepaper</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('case_study')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'case_study'
                          ? 'bg-cyan-950/40 border-cyan-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <FileText className={`w-4 h-4 shrink-0 ${workFormat === 'case_study' ? 'text-cyan-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Case Study</div>
                        <div className="text-[9px] text-zinc-500">Field investigation</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('essay')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'essay'
                          ? 'bg-purple-950/40 border-purple-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <FileText className={`w-4 h-4 shrink-0 ${workFormat === 'essay' ? 'text-purple-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Substack Essay</div>
                        <div className="text-[9px] text-zinc-500">Long-form analysis</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('carousel')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'carousel'
                          ? 'bg-amber-950/40 border-amber-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <Layers className={`w-4 h-4 shrink-0 ${workFormat === 'carousel' ? 'text-amber-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">News Carousel</div>
                        <div className="text-[9px] text-zinc-500">Instagram / visual</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('reel')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'reel'
                          ? 'bg-rose-950/40 border-rose-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <Play className={`w-4 h-4 shrink-0 ${workFormat === 'reel' ? 'text-rose-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">PTC Reel</div>
                        <div className="text-[9px] text-zinc-500">Broadcast video</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectFormatPreset('campaign')}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all ${
                        workFormat === 'campaign'
                          ? 'bg-emerald-950/40 border-emerald-500 text-white shadow-sm'
                          : 'bg-zinc-950/80 border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                      }`}
                    >
                      <Sparkles className={`w-4 h-4 shrink-0 ${workFormat === 'campaign' ? 'text-emerald-400' : 'text-zinc-400'}`} />
                      <div>
                        <div className="font-bold text-[11px]">Comms Campaign</div>
                        <div className="text-[9px] text-zinc-500">Strategy & outreach</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. AI Auto-Generation Assistant Panel */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 border border-[#d9823e]/30 shadow-lg space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-[#d9823e]/20 text-[#d9823e] flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-white text-xs flex items-center gap-1.5">
                          <span>Gemini AI Auto-Writer & Copy Generator</span>
                          <span className="px-1.5 py-0.2 rounded text-[9px] bg-[#d9823e]/20 text-[#d9823e] font-mono">Gemini 3.7</span>
                        </div>
                        <p className="text-[10px] text-zinc-400">
                          Type a headline or paste rough notes, then click generate to automatically write overview, lead & takeaways.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <select
                        value={aiTone}
                        onChange={(e) => setAiTone(e.target.value as any)}
                        className="bg-zinc-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-zinc-300 focus:outline-none focus:border-[#d9823e]"
                      >
                        <option value="journalistic">Journalistic & Objective</option>
                        <option value="academic">Academic & Analytical</option>
                        <option value="compelling">Compelling Storytelling</option>
                        <option value="technical">Technical & Detailed</option>
                      </select>

                      <button
                        type="button"
                        id="ai-generate-all-btn"
                        disabled={isGeneratingAI}
                        onClick={() => handleAIGenerate('generate_all')}
                        className="px-3.5 py-1.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold text-xs flex items-center gap-1.5 shadow transition-all disabled:opacity-50"
                      >
                        {isGeneratingAI ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>AI Writing...</span>
                          </>
                        ) : (
                          <>
                            <Wand2 className="w-3.5 h-3.5" />
                            <span>Auto-Write Details</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Optional Raw Notes / Paste Box Toggle */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowAiContextBox(!showAiContextBox)}
                      className="text-[11px] text-[#d9823e] hover:underline flex items-center gap-1 font-medium"
                    >
                      <Lightbulb className="w-3 h-3" />
                      <span>{showAiContextBox ? 'Hide rough notes / pasted draft input' : '+ Add rough notes, draft bullets, or pasted excerpt for AI context'}</span>
                    </button>

                    {showAiContextBox && (
                      <div className="mt-2 animate-in fade-in">
                        <textarea
                          rows={3}
                          value={aiRawContext}
                          onChange={(e) => setAiRawContext(e.target.value)}
                          placeholder="Paste raw article text, project brief, GitHub repo notes, or research abstract here to guide the AI..."
                          className="w-full bg-zinc-950 border border-white/10 rounded-xl p-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d9823e]"
                        />
                      </div>
                    )}
                  </div>

                  {/* AI Status / Notification Messages */}
                  {aiSuccessMessage && (
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-[11px]">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{aiSuccessMessage}</span>
                    </div>
                  )}

                  {aiError && (
                    <div className="flex items-center gap-2 p-2.5 rounded-xl bg-rose-950/60 border border-rose-800/60 text-rose-300 text-[11px]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{aiError}</span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                    {workFormat === 'app' ? 'App / Software Name & Tagline *' : workFormat === 'research' ? 'Research Paper / Study Title *' : 'Headline / Title *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={workTitle}
                    onChange={(e) => setWorkTitle(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                    placeholder={
                      workFormat === 'app' 
                        ? 'e.g. Ethicly | Interactive Media Ethics & Bias Evaluation Engine'
                        : workFormat === 'research'
                        ? 'e.g. Accessible Journalism: An Audit of Disability Representation & Media Ethics'
                        : 'e.g. Laxmi Puja pandals not disabled-friendly in Dhenkanal'
                    }
                  />
                </div>

                {/* Category & Platform */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Category *
                    </label>
                    <select
                      value={workCategory}
                      onChange={(e) => setWorkCategory(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none"
                    >
                      <option value="journalism">Journalism & Bylines</option>
                      <option value="apps">Apps & Digital Tools</option>
                      <option value="research">Academic Research & Papers</option>
                      <option value="the_lit_scroll">The Lit Scroll (Group E)</option>
                      <option value="substack">Substack In-Depth</option>
                      <option value="instagram">Instagram & Carousels</option>
                      <option value="communications">Corporate Communications</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      {workFormat === 'app' ? 'Platform / Hosted URL Type *' : workFormat === 'research' ? 'Institution / Publishing Journal *' : 'Publication / Outlet Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={workPlatform}
                      onChange={(e) => setWorkPlatform(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                      placeholder={
                        workFormat === 'app'
                          ? 'e.g. Web App / Chrome Extension / GitHub'
                          : workFormat === 'research'
                          ? 'e.g. IIMC Dhenkanal / Academic Journal'
                          : 'e.g. The Hans India / Substack / Instagram'
                      }
                    />
                  </div>
                </div>

                {/* URL (Redirect Link) */}
                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                    {workFormat === 'app' ? 'Live App URL or Repository Link *' : workFormat === 'research' ? 'Research Paper / Document / PDF Link *' : 'Outbound Redirect URL (Post / Article Link) *'}
                  </label>
                  <input
                    type="url"
                    required
                    value={workUrl}
                    onChange={(e) => setWorkUrl(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none font-mono"
                    placeholder="https://..."
                  />
                </div>

                {/* Excerpt with AI Enhance action */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider">
                      Short Excerpt / Lead Summary *
                    </label>
                    <button
                      type="button"
                      disabled={isGeneratingAI}
                      onClick={() => handleAIGenerate('enhance_existing')}
                      className="text-[11px] text-[#d9823e] hover:underline flex items-center gap-1 font-semibold disabled:opacity-50"
                    >
                      <Wand2 className="w-3 h-3" />
                      <span>AI Polish Lead</span>
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={workExcerpt}
                    onChange={(e) => setWorkExcerpt(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                    placeholder="Brief 1-2 sentence lead highlighting the core focus, findings, or capability."
                  />
                </div>

                {/* Extended Description with AI Enhance action */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider">
                      {workFormat === 'app' ? 'Technical Overview & App Architecture' : workFormat === 'research' ? 'Research Methodology & In-Depth Findings' : 'Full Reporting Context & Overview'}
                    </label>
                    <button
                      type="button"
                      disabled={isGeneratingAI}
                      onClick={() => handleAIGenerate('enhance_existing')}
                      className="text-[11px] text-[#d9823e] hover:underline flex items-center gap-1 font-semibold disabled:opacity-50"
                    >
                      <Wand2 className="w-3 h-3" />
                      <span>AI Expand Overview</span>
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={workDescription}
                    onChange={(e) => setWorkDescription(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                    placeholder="Detailed explanation of the on-ground investigation, research methodology, or application features."
                  />
                </div>

                {/* Image URL, Format & Duration */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Cover Image URL
                    </label>
                    <input
                      type="url"
                      value={workImage}
                      onChange={(e) => setWorkImage(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Format
                    </label>
                    <select
                      value={workFormat}
                      onChange={(e) => setWorkFormat(e.target.value as any)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none"
                    >
                      <option value="article">Byline Article</option>
                      <option value="app">Interactive Web App / Tool</option>
                      <option value="research">Academic Research Paper</option>
                      <option value="case_study">Case Study / Investigation</option>
                      <option value="essay">Substack Long-Form Essay</option>
                      <option value="carousel">Instagram Carousel</option>
                      <option value="reel">PTC Video Reel</option>
                      <option value="campaign">Communications Campaign</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Format Badge / Duration
                    </label>
                    <input
                      type="text"
                      value={workDuration}
                      onChange={(e) => setWorkDuration(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                      placeholder="e.g. 4 min read / Interactive App"
                    />
                  </div>
                </div>

                {/* Tags & Key Takeaways */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Tags (Comma-separated)
                    </label>
                    <input
                      type="text"
                      value={workTags}
                      onChange={(e) => setWorkTags(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                      placeholder="Accessibility, Journalism, DigitalTools"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Key Takeaways / Highlights (One per line)
                    </label>
                    <textarea
                      rows={2}
                      value={workTakeaways}
                      onChange={(e) => setWorkTakeaways(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                      placeholder="Field interviews across 10 sites&#10;RPwD compliance highlight"
                    />
                  </div>
                </div>

                {/* Featured checkbox */}
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="featured-checkbox"
                    checked={workFeatured}
                    onChange={(e) => setWorkFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-[#d9823e] focus:ring-[#d9823e] bg-zinc-900 border-white/20"
                  />
                  <label htmlFor="featured-checkbox" className="text-zinc-300 font-medium">
                    Feature prominently on home showcase
                  </label>
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingWorkId(null)}
                    className="px-4 py-2.5 rounded-xl bg-zinc-800 text-zinc-300 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold flex items-center gap-1.5 shadow-md"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Portfolio Entry</span>
                  </button>
                </div>

              </form>
            )}

          </div>
        )}

        {/* Tab 2: Profile & Biography */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="p-6 space-y-4 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Location / Base
                </label>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none"
                />
              </div>
            </div>

            {/* PHOTO 1: MAIN PORTRAIT PHOTO */}
            <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-zinc-200 font-bold uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#d9823e] text-black font-extrabold text-[10px] flex items-center justify-center">1</span>
                  <span>Photo 1: Main Portrait Photo (Hero Press Card & Avatar)</span>
                </label>
                <span className="text-[10px] text-zinc-500 font-mono">HERO CARD</span>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative group/avatar">
                  <img
                    src={profileForm.avatarUrl}
                    alt={profileForm.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 border-[#d9823e]/50 shadow-md shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => profileFileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity rounded-2xl flex items-center justify-center text-white"
                  >
                    <Camera className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 w-full space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={profileFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => profileFileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-[#d9823e] text-zinc-200 hover:text-black font-semibold text-xs transition-colors flex items-center gap-1.5 border border-white/10"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Main Portrait</span>
                    </button>

                    {onOpenChangePhoto && (
                      <button
                        type="button"
                        onClick={() => onOpenChangePhoto('hero')}
                        className="px-3.5 py-2 rounded-xl bg-[#d9823e]/20 hover:bg-[#d9823e] text-[#d9823e] hover:text-black font-semibold text-xs transition-colors flex items-center gap-1.5 border border-[#d9823e]/30"
                      >
                        <Crop className="w-3.5 h-3.5" />
                        <span>Crop & Frame Main Photo</span>
                      </button>
                    )}
                  </div>

                  <input
                    type="url"
                    value={profileForm.avatarUrl}
                    onChange={(e) => setProfileForm({ ...profileForm, avatarUrl: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-white text-xs font-mono placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                    placeholder="https://... direct image URL for main portrait"
                  />
                </div>
              </div>

              {/* Quick Presets for Photo 1 */}
              <div className="pt-2 border-t border-white/5 flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Main Presets:</span>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Classic Press
                </button>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Editorial Desk
                </button>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Digital Comms
                </button>
              </div>
            </div>

            {/* PHOTO 2: HORIZONTAL / LANDSCAPE PHOTO */}
            <div className="p-4 rounded-2xl bg-zinc-950/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-zinc-200 font-bold uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#d9823e] text-black font-extrabold text-[10px] flex items-center justify-center">2</span>
                  <span>Photo 2: Horizontal / Landscape Photo (About Section Frame)</span>
                </label>
                <span className="text-[10px] text-zinc-500 font-mono">ABOUT CARD</span>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative group/avatar">
                  <img
                    src={profileForm.aboutImageUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop"}
                    alt="Horizontal About Photo"
                    className="w-20 h-14 sm:w-24 sm:h-16 rounded-2xl object-cover object-center border-2 border-[#d9823e]/50 shadow-md shrink-0"
                  />
                  <button
                    type="button"
                    onClick={() => aboutFileInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity rounded-2xl flex items-center justify-center text-white"
                  >
                    <Camera className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex-1 w-full space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      ref={aboutFileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAboutPhotoUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => aboutFileInputRef.current?.click()}
                      className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-[#d9823e] text-zinc-200 hover:text-black font-semibold text-xs transition-colors flex items-center gap-1.5 border border-white/10"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Horizontal Image</span>
                    </button>

                    {onOpenChangePhoto && (
                      <button
                        type="button"
                        onClick={() => onOpenChangePhoto('about')}
                        className="px-3.5 py-2 rounded-xl bg-[#d9823e]/20 hover:bg-[#d9823e] text-[#d9823e] hover:text-black font-semibold text-xs transition-colors flex items-center gap-1.5 border border-[#d9823e]/30"
                      >
                        <Crop className="w-3.5 h-3.5" />
                        <span>Crop & Frame Horizontal Photo</span>
                      </button>
                    )}
                  </div>

                  <input
                    type="url"
                    value={profileForm.aboutImageUrl || ''}
                    onChange={(e) => setProfileForm({ ...profileForm, aboutImageUrl: e.target.value })}
                    className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-white text-xs font-mono placeholder-zinc-500 focus:border-[#d9823e] focus:outline-none"
                    placeholder="https://... direct image URL for horizontal photo"
                  />
                </div>
              </div>

              {/* Quick Presets for Photo 2 */}
              <div className="pt-2 border-t border-white/5 flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">Horizontal Presets:</span>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, aboutImageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Field Dispatch
                </button>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, aboutImageUrl: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?q=80&w=1200&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Documentary
                </button>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, aboutImageUrl: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?q=80&w=1200&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Media Briefing
                </button>
                <button
                  type="button"
                  onClick={() => setProfileForm({ ...profileForm, aboutImageUrl: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200&auto=format&fit=crop' })}
                  className="px-2 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-[10px] font-semibold"
                >
                  Broadcast Studio
                </button>
              </div>
            </div>

            <div>
              <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                Hero Summary (Short Introduction)
              </label>
              <textarea
                rows={2}
                value={profileForm.bio}
                onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white focus:border-[#d9823e] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                Extended Biography (About Section)
              </label>
              <textarea
                rows={4}
                value={profileForm.extendedBio}
                onChange={(e) => setProfileForm({ ...profileForm, extendedBio: e.target.value })}
                className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white focus:border-[#d9823e] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                Signature Quotation
              </label>
              <input
                type="text"
                value={profileForm.heroQuote}
                onChange={(e) => setProfileForm({ ...profileForm, heroQuote: e.target.value })}
                className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none"
              />
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-end gap-3">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Information</span>
              </button>
            </div>

          </form>
        )}

        {/* Tab 3: Social & Resume Links */}
        {activeTab === 'links' && (
          <form onSubmit={handleSaveProfile} className="p-6 space-y-4 text-xs">
            
            {/* Resume Link */}
            <div className="p-4 rounded-xl bg-black/40 border border-[#d9823e]/30 space-y-2">
              <label className="block text-[#d9823e] font-bold uppercase tracking-wider">
                Resume Google Drive URL (Know More Section) *
              </label>
              <input
                type="url"
                required
                value={profileForm.contact.resumeUrl}
                onChange={(e) => setProfileForm({
                  ...profileForm,
                  contact: { ...profileForm.contact, resumeUrl: e.target.value }
                })}
                className="w-full bg-zinc-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-white font-mono focus:border-[#d9823e] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Instagram Profile Link
                </label>
                <input
                  type="url"
                  value={profileForm.contact.instagram}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, instagram: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Instagram Story Highlights Link
                </label>
                <input
                  type="url"
                  value={profileForm.litScrollProject.highlightsUrl || ''}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    litScrollProject: { ...profileForm.litScrollProject, highlightsUrl: e.target.value }
                  })}
                  placeholder="https://www.instagram.com/stories/highlights/..."
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  LinkedIn Profile Link
                </label>
                <input
                  type="url"
                  value={profileForm.contact.linkedin}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, linkedin: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Substack Profile Link
                </label>
                <input
                  type="url"
                  value={profileForm.contact.substack}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, substack: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Linktree Profile Link
                </label>
                <input
                  type="url"
                  value={profileForm.contact.linktree}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, linktree: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  YouTube Channel Link
                </label>
                <input
                  type="url"
                  value={profileForm.contact.youtube}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, youtube: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  GitHub Profile / Repository Link (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/..."
                  value={profileForm.contact.github || ''}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, github: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Primary Email (Gmail)
                </label>
                <input
                  type="email"
                  value={profileForm.contact.email1}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, email1: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                  Alternate Email (Optional)
                </label>
                <input
                  type="email"
                  value={profileForm.contact.email2}
                  onChange={(e) => setProfileForm({
                    ...profileForm,
                    contact: { ...profileForm.contact, email2: e.target.value }
                  })}
                  className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white focus:border-[#d9823e] focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Are you sure you want to reset all portfolio data to the initial curated links and bylines?")) {
                    onResetToDefaults();
                    onClose();
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-red-950/50 hover:bg-red-900 text-red-300 text-xs font-semibold flex items-center gap-1.5 border border-red-800/40"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Default Bylines & Links</span>
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#d9823e] hover:bg-[#c4712f] text-black font-bold flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save All Links</span>
              </button>
            </div>

          </form>
        )}

        {/* Tab 4: Reviews & LinkedIn Screenshots */}
        {activeTab === 'reviews' && (
          <div className="p-6 space-y-6">
            
            {/* Add New LinkedIn Recommendation Form */}
            <div className="p-6 rounded-2xl bg-zinc-900/90 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-white font-serif font-bold text-base border-b border-white/10 pb-3">
                <Linkedin className="w-5 h-5 text-[#0077b5]" />
                <span>Add Verified LinkedIn Recommendation or Review</span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newReviewAuthor.trim()) return;

                  onAddReview({
                    authorName: newReviewAuthor.trim(),
                    role: newReviewRole.trim() || 'Colleague / Mentor',
                    organizationOrRelation: newReviewOrg.trim() || 'LinkedIn Recommendation',
                    comment: newReviewComment.trim() || 'Recommended Ruchita Sahukari on LinkedIn.',
                    rating: newReviewRating,
                    verified: true,
                    badge: newReviewBadge || 'LinkedIn Recommendation',
                    sourceUrl: newReviewLinkedInUrl.trim() || undefined,
                    screenshotUrl: newReviewScreenshot.trim() || undefined,
                    sourceType: 'linkedin'
                  });

                  setNewReviewAuthor('');
                  setNewReviewRole('');
                  setNewReviewOrg('');
                  setNewReviewLinkedInUrl('');
                  setNewReviewComment('');
                  setNewReviewScreenshot('');
                  setNewReviewRating(5);
                  setSaveNotification(true);
                  setTimeout(() => setSaveNotification(false), 2500);
                }}
                className="space-y-4 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Recommender Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Prof. Anand Pradhan / IPS Abhinav Sonkar"
                      value={newReviewAuthor}
                      onChange={(e) => setNewReviewAuthor(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#0077b5]"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Their Role / Designation
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Professor / Editorial Lead / Senior Reporter"
                      value={newReviewRole}
                      onChange={(e) => setNewReviewRole(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#0077b5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Company / Institution / Relationship
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., IIMC Dhenkanal / The Hans India"
                      value={newReviewOrg}
                      onChange={(e) => setNewReviewOrg(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#0077b5]"
                    />
                  </div>

                  <div>
                    <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                      Their LinkedIn Profile URL (Optional)
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.linkedin.com/in/..."
                      value={newReviewLinkedInUrl}
                      onChange={(e) => setNewReviewLinkedInUrl(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 rounded-xl px-3.5 py-2.5 text-white placeholder-zinc-500 focus:outline-none focus:border-[#0077b5]"
                    />
                  </div>
                </div>

                {/* Screenshot Upload */}
                <div className="p-3.5 rounded-xl bg-zinc-950 border border-white/10 space-y-3">
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider">
                    Attach LinkedIn Recommendation Screenshot
                  </label>
                  
                  <input
                    type="file"
                    ref={reviewFileInputRef}
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setIsUploadingReviewImg(true);
                        const reader = new FileReader();
                        reader.onload = (event) => {
                          if (event.target?.result) {
                            setNewReviewScreenshot(event.target.result as string);
                            setIsUploadingReviewImg(false);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    accept="image/*"
                    className="hidden"
                  />

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button
                      type="button"
                      onClick={() => reviewFileInputRef.current?.click()}
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold flex items-center justify-center gap-2 border border-white/10"
                    >
                      <Upload className="w-4 h-4 text-[#0077b5]" />
                      <span>{isUploadingReviewImg ? 'Uploading...' : 'Upload Screenshot Image'}</span>
                    </button>
                    
                    <span className="text-zinc-500 self-center text-[11px]">or image URL:</span>

                    <input
                      type="url"
                      placeholder="https://...image.png"
                      value={newReviewScreenshot}
                      onChange={(e) => setNewReviewScreenshot(e.target.value)}
                      className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-zinc-600 focus:outline-none focus:border-[#0077b5]"
                    />
                  </div>

                  {newReviewScreenshot && (
                    <div className="relative rounded-lg overflow-hidden border border-white/15 max-h-36">
                      <img 
                        src={newReviewScreenshot} 
                        alt="Screenshot Preview" 
                        className="w-full h-auto object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setNewReviewScreenshot('')}
                        className="absolute top-2 right-2 p-1 bg-black/70 hover:bg-black text-white rounded-full"
                        title="Remove screenshot"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Recommendation Quote */}
                <div>
                  <label className="block text-zinc-300 font-bold uppercase tracking-wider mb-1">
                    Recommendation Text (Transcribed from LinkedIn)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Enter what they wrote in their recommendation..."
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl p-3 text-white placeholder-zinc-500 focus:outline-none focus:border-[#0077b5]"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#0077b5] hover:bg-[#005582] text-white font-bold flex items-center gap-1.5 shadow-md shadow-[#0077b5]/30"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Save Recommendation to Portfolio</span>
                  </button>
                </div>
              </form>
            </div>

            {/* List of Existing Reviews & Endorsements */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Current Endorsements & Recommendations ({reviews.length})
              </h4>

              {reviews.length === 0 ? (
                <div className="p-8 rounded-2xl bg-zinc-900/50 border border-white/10 text-center text-xs text-zinc-500">
                  No recommendations saved yet. Use the form above to add your LinkedIn recommendations or invite visitors to write on the site!
                </div>
              ) : (
                <div className="space-y-3">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-xl bg-zinc-900 border border-white/10 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-xs">{rev.authorName}</span>
                          <span className="text-[11px] text-zinc-400">({rev.role} &bull; {rev.organizationOrRelation})</span>
                          {rev.sourceType === 'linkedin' && (
                            <span className="px-2 py-0.5 rounded-full bg-[#0077b5]/20 text-[#38bdf8] text-[9px] font-bold">
                              LinkedIn
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-300 italic line-clamp-2">
                          "{rev.comment}"
                        </p>
                        {rev.screenshotUrl && (
                          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                            <Check className="w-3 h-3" /> Screenshot Attached
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => onDeleteReview(rev.id)}
                        className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900 text-red-300 text-xs border border-red-800/30"
                        title="Delete recommendation"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
