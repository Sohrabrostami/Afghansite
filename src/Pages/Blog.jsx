// React_TinyMCE_Editor.jsx
// یک کامپوننت کامل ری‌اکت برای ویرایشگر مانند ادیتور کلاسیک وردپرس (TinyMCE)
// شامل: ادیتور (TinyMCE), انتخاب تصویر شاخص (Featured Image), تنظیمات سئو ساده، ذخیره‌سازی در localStorage، و صفحه فهرست مقالات
// توضیحات نصب:
// 1) نصب بسته‌های مورد نیاز:
//    npm install @tinymce/tinymce-react uuid
// 2) (اختیاری) اگر می‌خواهید از Tiny Cloud استفاده کنید یک API Key بگیرید یا از "no-api-key" برای توسعه استفاده کنید.
// 3) این کد از Tailwind برای استایل استفاده می‌کند؛ اگر ندارید می‌توانید کلاس‌ها را به CSS ساده تبدیل کنید.

import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Editor } from '@tinymce/tinymce-react';
import { v4 as uuidv4 } from 'uuid';
import { useAdmin } from '../Context/AdminContext';
import AdminLogin from '../Components/AdminLogin';

const STORAGE_KEY = 'afghan_beauty_posts';
const EMPTY_META = { title: '', description: '', keywords: '' };

// ---------- FeaturedImage Component ----------
function FeaturedImage({ value, onChange }) {
  const fileInputRef = useRef(null);
  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      onChange(ev.target.result); // base64 data URL
    };
    reader.readAsDataURL(f);
  };
  return (
    <div className="p-3 border rounded-md bg-white">
      <label className="block font-semibold mb-2">تصویر شاخص</label>
      {value ? (
        <div className="mb-2">
          <img src={value} alt="featured" className="w-full max-h-48 object-cover rounded" />
          <div className="flex gap-2 mt-2">
            <button className="btn btn-danger" onClick={() => onChange('')}>حذف</button>
            <button className="btn btn-primary" onClick={() => fileInputRef.current.click()}>تغییر</button>
          </div>
        </div>
      ) : (
        <div className="mb-2 space-y-2 text-sm text-gray-600">
          <p>تصویری انتخاب نشده</p>
          <button className="btn btn-primary" onClick={() => fileInputRef.current.click()}>انتخاب تصویر</button>
        </div>
      )}
      <input ref={fileInputRef} type="file" accept="image/*" style={{display:'none'}} onChange={handleFile} />
      <div className="text-xs text-gray-500">برای حجم‌های بزرگ توصیه می‌شود تصویر را بهینه کنید.</div>
    </div>
  );
}

// ---------- SEOSettings Component ----------
function SEOSettings({ meta, onChange }) {
  return (
    <div className="p-3 border rounded-md bg-white">
      <h4 className="font-semibold mb-2">تنظیمات سئو</h4>
      <label className="text-sm">عنوان سئو</label>
      <input value={meta.title || ''} onChange={(e)=>onChange({...meta, title:e.target.value})} className="w-full p-2 border rounded mb-2" />
      <label className="text-sm">توضیحات متا</label>
      <textarea value={meta.description || ''} onChange={(e)=>onChange({...meta, description:e.target.value})} className="w-full p-2 border rounded mb-2" rows={3} />
      <label className="text-sm">کلمات کلیدی (با ویرگول جدا کنید)</label>
      <input value={meta.keywords || ''} onChange={(e)=>onChange({...meta, keywords:e.target.value})} className="w-full p-2 border rounded" />
    </div>
  );
}

// ---------- PostsList Component (برای نمایش مقالات منتشرشده) ----------
function PostsList({ posts, onDelete, onShare }) {
  if (!posts || posts.length === 0) return <div className="p-4 text-center text-gray-600">هنوز مطلبی منتشر نشده</div>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {posts.map(p=> (
        <article key={p.id} id={`post-${p.id}`} className="border rounded shadow-sm overflow-hidden bg-white">
          {p.featuredImage && <img src={p.featuredImage} alt="feat" className="w-full h-48 object-cover" />}
          <div className="p-4">
            <h3 className="text-lg font-bold mb-1">{p.title}</h3>
            <div className="text-xs text-gray-500 mb-2">{p.category} • {p.date}</div>
            {p.excerpt && <p className="text-sm text-slate-600 mb-3">{p.excerpt}</p>}
            <div className="prose max-w-none" dangerouslySetInnerHTML={{__html: p.content}} />
            <div className="flex gap-2 mt-3">
              <button className="btn" onClick={()=>onShare(p.id)}>کپی لینک</button>
              <button className="btn btn-danger" onClick={()=>onDelete(p.id)}>حذف</button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

// ---------- Main EditorPage Component ----------
export default function Blog() {
  const { isAdmin } = useAdmin();
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState('تکنولوژی');
  const [content, setContent] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [meta, setMeta] = useState({ ...EMPTY_META });
  const [posts, setPosts] = useState([]);
  const editorRef = useRef(null);

  // بارگذاری از localStorage
  useEffect(()=>{
    if (typeof window === 'undefined') return;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if(!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setPosts(parsed);
      }
    } catch (error) {
      console.error('Failed to parse stored posts', error);
      window.localStorage.removeItem(STORAGE_KEY);
    }
  },[]);

  useEffect(()=>{
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  },[posts]);

  // TinyMCE images_upload_handler برای تبدیل به base64
  const imagesUploadHandler = (blobInfo, success, failure, progress) => {
    const reader = new FileReader();
    reader.onload = () => {
      success(reader.result); // داده base64
    };
    reader.onerror = () => {
      failure('خطا در خواندن تصویر');
    };
    reader.readAsDataURL(blobInfo.blob());
  };

  const resetForm = () => {
    setTitle('');
    setExcerpt('');
    setCategory('تکنولوژی');
    setContent('');
    setFeaturedImage('');
    setMeta({ ...EMPTY_META });
    if (editorRef.current) {
      editorRef.current.setContent('');
    }
  };

  const publish = () => {
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if(!trimmedTitle) { alert('عنوان خالی است'); return; }
    if(!trimmedContent || trimmedContent === '<p></p>') { alert('محتوا خالی است'); return; }
    const textContent = editorRef.current?.getContent({ format: 'text' })?.trim() || '';
    const fallbackExcerpt = excerpt.trim() || (textContent ? `${textContent.slice(0, 140)}${textContent.length > 140 ? '…' : ''}` : '');
    const newPost = {
      id: uuidv4(),
      title: trimmedTitle,
      excerpt: fallbackExcerpt,
      category,
      content,
      featuredImage,
      meta,
      date: new Date().toLocaleString('fa-IR'),
    };
    setPosts(prev=>[newPost, ...prev]);
    resetForm();
    alert('مقاله منتشر شد.');
  };

  const deletePost = (id) => {
    if(!confirm('آیا مطمئنید حذف شود؟')) return;
    setPosts(prev=>prev.filter(p=>p.id!==id));
  };

  const handleCopyLink = async (id) => {
    if (typeof window === 'undefined') return;
    const permalink = `${window.location.origin}/blog#post-${id}`;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(permalink);
        alert('لینک کپی شد');
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch (error) {
      console.warn('Clipboard error', error);
      window.prompt('لطفاً لینک را کپی کنید:', permalink);
    }
  };

  // If not admin, show login form
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-100/80 px-4 py-6" dir="rtl">
        <div className="mx-auto max-w-4xl">
          <AdminLogin />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/80 px-4 py-6" dir="rtl">
      <div className="mx-auto max-w-6xl space-y-6">
        <AdminLogin />
        <header className="flex flex-col gap-3 rounded-2xl bg-white/90 p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-slate-500">انتشار سریع مقالات، راهنماها و اخبار فروشگاه</p>
            <h1 className="text-2xl font-bold text-slate-900">ویرایشگر بلاگ افغان بیوتی</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" onClick={publish}>انتشار</button>
            <button className="btn" onClick={resetForm}>پاک‌سازی</button>
            <Link to="/مطالب" className="btn ghost">مشاهده مطالب منتشر شده</Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-4 shadow">
              <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="افزودن عنوان" className="w-full rounded border border-slate-200 p-3 mb-3 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />
              <input value={excerpt} onChange={e=>setExcerpt(e.target.value)} placeholder="خلاصه کوتاه" className="w-full rounded border border-slate-200 p-2 mb-3 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-100" />

              <Editor
                  apiKey="shdr8pvfz67yw82ewry2in06ljsij9b1ytldnuk5se0tzwsr"
                onInit={(evt, editor) => editorRef.current = editor}
                value={content}
                init={{
                  height: 500,
                  menubar: true,
                  directionality: 'rtl',
                  language: 'fa',
                  plugins: [
                    'advlist autolink lists link image charmap preview anchor',
                    'searchreplace visualblocks code fullscreen',
                    'insertdatetime media table paste code help wordcount',
                    'textcolor'
                  ],
                  toolbar: 'undo redo | formatselect | bold italic underline forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media | table | removeformat | code | preview',
                  images_upload_handler: imagesUploadHandler,
                  content_style: 'body { font-family: Vazirmatn, sans-serif; font-size: 16px }',
                  forced_root_block : 'p'
                }}
                onEditorChange={(val)=>setContent(val)}
              />

            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-white p-4 shadow">
              <label className="block font-semibold mb-2">دسته‌بندی</label>
              <select value={category} onChange={e=>setCategory(e.target.value)} className="w-full p-2 border rounded">
                <option>تکنولوژی</option>
                <option>طراحی</option>
                <option>بازاریابی</option>
                <option>آموزش</option>
              </select>
            </div>

            <FeaturedImage value={featuredImage} onChange={setFeaturedImage} />

            <SEOSettings meta={meta} onChange={setMeta} />

            <div className="rounded-2xl bg-white p-3 shadow">
              <label className="block font-semibold mb-2">پیش‌نمایش خلاصه</label>
              <div className="text-sm text-gray-700 mb-2">{excerpt || 'خلاصه‌ای وجود ندارد'}</div>
              <div className="text-xs text-gray-500">عنوان سئو: {meta.title || '—'}</div>
            </div>
          </aside>
        </div>

        <section className="rounded-2xl bg-white shadow">
          <h2 className="p-4 border-b font-semibold">مقالات منتشر شده</h2>
          <PostsList posts={posts} onDelete={deletePost} onShare={handleCopyLink} />
        </section>

      </div>
    </div>
  );
}

/*
نکات اجرای سریع:
- این فایل را در پروژه ری‌اکت خود ذخیره کنید و در یک صفحه رندر کنید.
- برای استایل‌های دکمه‌ها می‌توانید کلاس‌های "btn" و "btn-primary" را در CSS خود اضافه کنید، یا اگر Tailwind دارید، کلاس‌ها را عوض کنید.
- تصاویر داخل ادیتور هنگام آپلود به base64 تبدیل می‌شوند و داخل محتوا قرار می‌گیرند؛ در صورت نیاز می‌توانیم مکانیزم آپلود سرور را هم اضافه کنیم.
- امنیت: الان محتوا با dangerouslySetInnerHTML نمایش داده می‌شود؛ در تولید، اگر محتوا از کاربران دیگر می‌آید، آن را باید پاک‌سازی (sanitize) کنید.
*/
