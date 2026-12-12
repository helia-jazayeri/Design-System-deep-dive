import { defineMessages } from '../define';

/** Failed requests: toasts, inline notices, page-level error states. */
export const messages = defineMessages(
  {
    'errors.offline': "You're offline. Check your connection and try again. Nothing was saved.",
    'errors.server': 'Something went wrong on our side. Nothing was saved. Try again in a moment.',
    'errors.timeout': 'That took too long, so we stopped waiting. Nothing was saved. Try again.',
    'errors.session': 'Your session ended. Sign in again to continue.',
    'errors.conflict': 'This changed while you were working on it. Go back and look at the latest version.',

    'errors.banner.offline.title': "You're offline",
    'errors.banner.offline.body': "You can still read what's on screen, but changes can't be saved until you're back online.",
    'errors.banner.slow.title': 'Your connection is slow',
    'errors.banner.slow.body': 'Pages and saves may take a few seconds.',
    'errors.banner.server.title': "We're having trouble on our side",
    'errors.banner.server.body': 'Some actions may fail. Your data is safe.',
    'errors.banner.retry': 'Check again',

    'errors.page.offline.title': "You're offline",
    'errors.page.offline.body': "We can't load this page without a connection. Check your Wi-Fi or mobile data, then try again.",
    'errors.page.server.title': "We couldn't load this page",
    'errors.page.server.body': 'This is on our side, not yours. Your data is safe. Try again in a moment.',
    'errors.page.timeout.title': 'This page took too long',
    'errors.page.timeout.body': 'The server did not answer in time. Try again.',
    'errors.page.conflict.title': "We couldn't load this page",
    'errors.page.conflict.body': 'Try again.',
    'errors.page.loading': 'Loading…',

    'errors.notFound.title': "We couldn't find that page",
    'errors.notFound.body': 'The address may be mistyped, or the page was removed.',
    'errors.notFound.action': 'Go to the dashboard',
  },
  {
    'errors.offline': 'اتصال شما به اینترنت قطع است. اتصال را بررسی کنید و دوباره تلاش کنید. چیزی ذخیره نشد.',
    'errors.server': 'مشکلی از سمت ما پیش آمد و چیزی ذخیره نشد. کمی بعد دوباره تلاش کنید.',
    'errors.timeout': 'پاسخ خیلی طول کشید و منتظر نماندیم. چیزی ذخیره نشد. دوباره تلاش کنید.',
    'errors.session': 'نشست شما تمام شد. برای ادامه دوباره وارد شوید.',
    'errors.conflict': 'این مورد هم‌زمان با کار شما تغییر کرد. به عقب برگردید و آخرین نسخه را ببینید.',

    'errors.banner.offline.title': 'به اینترنت وصل نیستید',
    'errors.banner.offline.body': 'هنوز می‌توانید آنچه روی صفحه است را ببینید، اما تا وقتی اینترنت وصل نشود تغییرات ذخیره نمی‌شوند.',
    'errors.banner.slow.title': 'اینترنت شما کند است',
    'errors.banner.slow.body': 'بارگذاری صفحه‌ها و ذخیره‌ها ممکن است چند ثانیه طول بکشد.',
    'errors.banner.server.title': 'سرور ما مشکل دارد',
    'errors.banner.server.body': 'ممکن است بعضی کارها انجام نشوند. اطلاعات شما در امان است.',
    'errors.banner.retry': 'بررسی دوباره',

    'errors.page.offline.title': 'به اینترنت وصل نیستید',
    'errors.page.offline.body': 'بدون اینترنت نمی‌توانیم این صفحه را باز کنیم. اتصال وای‌فای یا اینترنت همراه را بررسی کنید و دوباره تلاش کنید.',
    'errors.page.server.title': 'نتوانستیم این صفحه را باز کنیم',
    'errors.page.server.body': 'مشکل از سمت ما است، نه شما. اطلاعات شما در امان است. کمی بعد دوباره تلاش کنید.',
    'errors.page.timeout.title': 'باز شدن این صفحه خیلی طول کشید',
    'errors.page.timeout.body': 'سرور به‌موقع جواب نداد. دوباره تلاش کنید.',
    'errors.page.conflict.title': 'نتوانستیم این صفحه را باز کنیم',
    'errors.page.conflict.body': 'دوباره تلاش کنید.',
    'errors.page.loading': 'در حال بارگذاری…',

    'errors.notFound.title': 'این صفحه پیدا نشد',
    'errors.notFound.body': 'ممکن است نشانی را اشتباه نوشته باشید یا صفحه حذف شده باشد.',
    'errors.notFound.action': 'رفتن به داشبورد',
  },
);
