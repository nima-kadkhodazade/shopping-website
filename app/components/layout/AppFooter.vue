<script setup>
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Truck,
  HandCoins,
  Headset,
} from "@lucide/vue";
import InstagramFillIcon from "@iconify-vue/akar-icons/instagram-fill";
import TelegramFillIcon from "@iconify-vue/akar-icons/telegram-fill";
import XFillIcon from "@iconify-vue/akar-icons/x-fill";
</script>
<template>
  <footer class="text-text-green sticky overflow-hidden bg-bg-green p-10">
    <!-- Top Side Of Footer -->
    <div
      class="flex flex-wrap wrap-normal lg:justify-around justify-center gap-10 lg:gap-0 p-5"
    >
      <div class="flex flex-col justify-center gap-5">
        <div class="flex items-center gap-5 w-full">
          <Leaf size="60" />
          <div class="flex flex-col">
            <h1 class="text-4xl font-semibold">خشکبار من</h1>
            <h2>طعم طبیعت، در زندگی شما</h2>
          </div>
        </div>
        <div class="flex justify-between">
          <span
            class="border border-transparent hover:bg-text-green hover:text-bg-green cursor-pointer transition-colors rounded-full p-2"
          >
            <InstagramFillIcon height="24" />
          </span>
          <span
            class="border border-transparent hover:bg-text-green hover:text-bg-green cursor-pointer transition-colors rounded-full p-2"
          >
            <TelegramFillIcon height="24" />
          </span>
          <span
            class="border border-transparent hover:bg-text-green hover:text-bg-green cursor-pointer transition-colors rounded-full p-2"
          >
            <XFillIcon height="24" />
          </span>
          <span
            class="border border-transparent hover:bg-text-green hover:text-bg-green cursor-pointer transition-colors rounded-full p-2"
          >
            <Mail />
          </span>
        </div>
      </div>
      <div class="flex flex-col gap-4">
        <h1 class="text-3xl">دسته‌بندی محصولات</h1>
        <ul class="flex items-center lg:items-start flex-col gap-2">
          <li class="item-animate">پسته</li>
          <li class="item-animate">بادام</li>
          <li class="item-animate">گردو</li>
          <li class="item-animate">فندق</li>
          <li class="item-animate">کشمش و مویز</li>
          <li class="item-animate">میوه خشک</li>
          <li class="item-animate">آجیل و مخلوط</li>
        </ul>
      </div>
      <div class="flex flex-col gap-4">
        <h1 class="text-3xl">لینک های سریع</h1>
        <ul class="flex items-center lg:items-start flex-col gap-2">
          <li class="item-animate">صفحه اصلی</li>
          <li class="item-animate">درباره ما</li>
          <li class="item-animate">تماس با ما</li>
          <li class="item-animate">سوالات متداول</li>
        </ul>
      </div>
      <div class="flex items-center lg:items-start flex-col gap-4">
        <h1 class="text-3xl">تماس با ما</h1>
        <ul class="flex flex-col gap-2">
          <li>
            <div class="flex flex-col lg:flex-row items-center gap-1">
              <MapPin />
              <p>تهران، خیابان ولیعصر، پلاک ۱۲۳</p>
            </div>
          </li>
          <li>
            <div class="flex flex-col lg:flex-row items-center gap-1">
              <Phone />
              <p>۰۲۱-۱۲۳۴۵۶۷۸</p>
            </div>
          </li>
          <li>
            <div class="flex flex-col lg:flex-row items-center gap-1">
              <Mail />
              <p>info@khoshkbar.ir</p>
            </div>
          </li>
          <li>
            <div class="flex flex-col lg:flex-row items-center gap-1">
              <Clock />
              <p class="text-2xl">ساعات پاسخگویی</p>
            </div>
            <div>
              <span> شنبه تا پنجشنبه، ساعت ۸ صبح تا ۱۰ شب </span>
            </div>
          </li>
        </ul>
      </div>
      <div class="flex items-center lg:items-start flex-col gap-4">
        <h1 class="text-3xl">عضویت در خبرنامه</h1>
        <ul class="flex flex-col gap-5">
          <li class="text-center">
            <p>
              برای اطلاع از تخفیف‌ها و جدیدترین محصولات، ایمیل خود را وارد کنید.
            </p>
          </li>
          <li>
            <input
              class="bg-bg-green py-2 w-1/2 outline-none border px-4 text-white border-text-green placeholder:text-text-green"
              placeholder="ایمیل شما..."
              type="text"
            />
            <button
              class="w-1/2 outline-none border border-text-green py-2 bg-text-green text-bg-green hover:bg-bg-green hover:text-text-green transition-colors cursor-pointer"
            >
              عضویت
            </button>
          </li>
        </ul>
      </div>
    </div>
    <!-- Bootom Side Of Footer -->
    <!-- Right Side Of Bootom Footer -->
    <div class="flex flex-wrap lg:justify-around border-t p-5 lg:items-center">
      <div>
        <p>© تمامی حقوق این وب‌سایت محفوظ است.</p>
        <div>
          <ul class="flex justify-between">
            <li class="item-animate">صفحه اصلی</li>
            <li class="item-animate">تماس با ما</li>
            <li class="item-animate">درباره ما</li>
          </ul>
        </div>
      </div>
      <!-- Left Side Of Bootom Footer -->
      <div>
        <ul
          class="hidden lg:flex justify-center items-center flex-wrap p-10 gap-10 text-text-green cursor-default"
        >
          <li
            class="lg:flex lg:flex-row lg:items-center gap-4 flex flex-col text-center items-center"
          >
            <ShieldCheck size="60" />
            <span>
              <h1 class="text-2xl font-semibold">تضمین کیفیت</h1>
              <p>محصولات تازه و درجه یک</p>
            </span>
          </li>
          <li
            class="lg:flex lg:flex-row lg:items-center gap-4 flex flex-col text-center items-center"
          >
            <Truck size="60" />
            <span>
              <h1 class="text-2xl font-semibold">ارسال سریع</h1>
              <p>به سراسر کشور</p>
            </span>
          </li>
          <li
            class="lg:flex lg:flex-row lg:items-center gap-4 flex flex-col text-center items-center"
          >
            <HandCoins size="60" />
            <span>
              <h1 class="text-2xl font-semibold">خرید مطمئن</h1>
              <p>محصولات با ضمانت بازگشت وجه</p>
            </span>
          </li>
          <li
            class="lg:flex lg:flex-row lg:items-center gap-4 flex flex-col text-center items-center"
          >
            <Headset size="60" />
            <span>
              <h1 class="text-2xl font-semibold">پشتیبانی ۲۴ ساعته</h1>
              <p>در تمام روز های هفته</p>
            </span>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
