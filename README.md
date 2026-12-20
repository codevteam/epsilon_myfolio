# AboutMy

**هر آنچه منم.** یک سرویس دوزبانه برای ساخت و انتشار صفحهٔ حرفه‌ای شخصی؛ مهارت‌ها، مسیر و نمونه‌کارها را در نشانی مستقل خودت روایت کن. این پروژه با Laravel، Vue 3، TypeScript، Inertia.js، Tailwind CSS، Vite و MySQL ساخته می‌شود.

## پیش‌نیازها

- Git
- Docker Desktop با Linux containers فعال و Docker Compose v2
- دسترسی Docker به رجیستری‌های موردنیاز برای دریافت imageها و نصب بسته‌ها
- پورت‌های `8000` و `5173` آزاد باشند. دیتابیس به میزبان publish نشده است.

Docker Desktop باید در حال اجرا باشد. در Windows فرمان‌ها را در PowerShell و ریشه پروژه اجرا کنید. در macOS/Linux نیز فرمان‌های `docker compose` قابل استفاده‌اند.

## راه‌اندازی سریع

```powershell
git clone https://github.com/codevteam/epsilon_myfolio.git
cd epsilon_myfolio
Copy-Item .env.example .env
docker compose up --build
```

اجرای اول به دلیل دریافت imageها و نصب Composer/npm ممکن است طول بکشد. پس از آماده‌شدن سرویس‌ها:

- برنامه: <http://localhost:8000>
- سرور توسعه Vite: <http://localhost:5173>
- MySQL از شبکه Compose با نام `db:3306` در دسترس برنامه است.

در پنجره PowerShell دیگری، راه‌اندازی اولیه Laravel را انجام دهید:

```powershell
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
```

پیش از `migrate --seed`، نشانی ایمیل مدیر اولیه را در `CMS_ADMIN_EMAIL` در فایل `.env` تنظیم کنید. Seeder فقط همان حساب را مدیر سامانه می‌کند؛ ثبت‌نام‌های عمومی نقش صاحب رزومه با وضعیت انتظار می‌گیرند. ایمیل تأیید و بازنشانی گذرواژهٔ مدیر محلی در Mailpit دیده می‌شود.

اگر `app` هنوز بالا نیامده، `docker compose ps` و `docker compose logs -f db` را بررسی کنید و پس از آماده‌شدن دیتابیس فرمان‌ها را اجرا کنید. `key:generate` فقط یک‌بار برای محیط محلی لازم است؛ کلید را دوباره تولید نکنید.

## چرخه روزمره کار

```powershell
# اجرا در پس‌زمینه
docker compose up -d

# وضعیت سرویس‌ها
docker compose ps

# لاگ همه سرویس‌ها یا یک سرویس مشخص
docker compose logs -f
docker compose logs -f app

# فرمان‌های Laravel
docker compose exec app php artisan migrate
docker compose exec app php artisan route:list

# بررسی و ساخت فرانت‌اند
docker compose exec frontend npm run check
docker compose exec frontend npm run types:check
docker compose exec frontend npm run build

# توقف کانتینرها، با حفظ داده‌ها
docker compose down
```

برای اجرای پیش‌زمینه و دیدن زنده لاگ‌ها از `docker compose up --build` استفاده کنید؛ `Ctrl+C` اجرای پیش‌زمینه را متوقف می‌کند. سپس `docker compose down` شبکه و کانتینرهای پروژه را جمع می‌کند.

## سرویس‌ها و داده‌ها

| سرویس | کاربرد | پورت میزبان |
| --- | --- | --- |
| `app` | Laravel/PHP و وب‌سرور توسعه | `8000` |
| `frontend` | Node و Vite HMR | `5173` |
| `db` | MySQL 8.4 با health check | منتشر نشده |
| `mailpit` | دریافت ایمیل‌های توسعه و مشاهده آن‌ها | `8025` (صندوق وب) |

پروژه به `/var/www/html` متصل است. وابستگی‌های Composer در پوشه پروژه نصب می‌شوند؛ برای `node_modules` و داده MySQL volume پایدار وجود دارد. `docker compose down` این volumeها را پاک نمی‌کند.

**هشدار:** `docker compose down -v` volumeها، از جمله اطلاعات دیتابیس و بسته‌های cacheشده Compose را حذف می‌کند. فقط در صورت قصد پاک‌کردن این داده‌ها آن را اجرا کنید.

اعتبارنامه‌های دیتابیس در `compose.yaml` فقط برای توسعه محلی هستند و نباید در محیط واقعی استفاده شوند. دیتابیس به میزبان expose نشده است.

## پیکربندی محیط

فایل `.env` محلی از `.env.example` ساخته می‌شود و نباید commit شود. برنامه برای اتصال به MySQL از این مقادیر استفاده می‌کند:

```dotenv
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=epsilon
DB_USERNAME=epsilon
DB_PASSWORD=local-dev-only
```

اگر اعتبارنامه‌ها را تغییر می‌دهید، مقادیر `environment` سرویس‌های `app` و `db` را هماهنگ کنید.

### ایمیل در محیط توسعه (Mailpit)

در محیط محلی، Laravel ایمیل را از طریق SMTP داخلی به Mailpit می‌فرستد؛ هیچ ایمیلی به گیرنده واقعی ارسال نمی‌شود. پس از اجرای Compose، صندوق را در [http://localhost:8025](http://localhost:8025) باز کنید. تنظیمات SMTP داخل شبکه Docker عبارت‌اند از `MAIL_HOST=mailpit` و `MAIL_PORT=1025`؛ پورت SMTP فقط داخل شبکه Compose در دسترس است.

برای گرفتن لینک تأیید ایمیل، از صفحه ثبت‌نام/ورود برنامه درخواست ارسال مجدد بدهید و ایمیل مربوطه را در Mailpit باز کنید. اگر تنظیمات تازه اعمال نشده بود، کانتینر `app` را بازسازی/راه‌اندازی کنید تا متغیرهای محیطی جدید خوانده شوند. در محیط واقعی باید `MAIL_MAILER=smtp` و میزبان، پورت، TLS و اعتبارنامه‌های سرویس ایمیل واقعی را در تنظیمات محرمانه همان محیط قرار دهید؛ Mailpit برای تحویل واقعی ایمیل طراحی نشده است.

## رجیستری‌ها و mirrorهای سازمانی

به‌طور پیش‌فرض imageهای رسمی و منابع پیش‌فرض Composer استفاده می‌شوند. در صورت داشتن mirror مجاز، پیش از build در PowerShell تنظیم کنید:

```powershell
$env:COMPOSER_IMAGE = "registry.example.org/library/composer:2"
$env:MYSQL_IMAGE = "registry.example.org/library/mysql:8.4"
$env:ALPINE_MIRROR = "https://packages.example.org/alpine"
$env:PACKAGIST_MIRROR = "https://composer.example.org"
docker compose build --no-cache
docker compose up
```

نشانی‌های `example.org` نمونه‌اند و باید با mirror واقعی جایگزین شوند. `PACKAGIST_MIRROR` باید repository سازگار با Packagist باشد. mirror رجیستری Docker تنظیم جداگانه‌ای در Docker Desktop دارد. متغیرهای PowerShell تا پایان همان نشست باقی می‌مانند.

## بررسی و رفع اشکال Docker

برای بررسی موتور Docker:

```powershell
docker version
docker info
docker compose version
```

اگر بخش Server خطا داد یا اتصال به `docker_engine` برقرار نشد، Docker Desktop را باز کنید، منتظر آماده‌شدن موتور Linux بمانید و دوباره `docker info` را اجرا کنید. سپس سرویس‌ها و لاگ‌ها را ببینید:

```powershell
docker compose ps
docker compose logs --tail=100
```

برای بازسازی imageها پس از تغییر Dockerfile:

```powershell
docker compose down
docker compose build --no-cache
docker compose up
```

این کار volume دیتابیس را حفظ می‌کند؛ حذف volume برای خطای معمول build لازم نیست.

اگر Windows خطای دسترسی به Docker pipe یا `C:\Users\<نام کاربر>\.docker\config.json` داد، مطمئن شوید Docker Desktop با همان حساب کاربر فعال است و مجوز دسترسی آن حساب به Docker Desktop برقرار است. این خطا از Laravel نیست.

اگر پورت `8000` یا `5173` اشغال بود، پردازش اشغال‌کننده را متوقف کنید یا mapping پورت را در `compose.yaml` تغییر دهید؛ برای نمونه `"8001:8000"` برنامه را روی پورت میزبان `8001` می‌آورد.

## اسناد پروژه

- [`doc/0-product-and-agent-brief.md`](doc/0-product-and-agent-brief.md): بریف محصول و الزامات
- [`doc/1-product-design.md`](doc/1-product-design.md): جهت طراحی و تجربه کاربری
- [`ARCHITECTURE.md`](ARCHITECTURE.md): معماری سرویس چندمستاجری و قواعد جداسازی داده
- [`DATABASE.md`](DATABASE.md): طرح داده و قواعد مالکیت هر رزومه
- [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md): برنامه اجرای فازها
- [`doc/decisions/ADR-001-multi-tenant-portfolio-service.md`](doc/decisions/ADR-001-multi-tenant-portfolio-service.md): تصمیم‌های تأییدشده برای سرویس چندکاربره

## وضعیت فعلی

ثبت‌نام کاربران، رزومهٔ جداگانه و قابل‌ویرایش برای هر حساب، تأیید مستقل حساب و رزومه، مسدودسازی با ثبت دلیل، پنل مدیریت در همان CMS، آدرس اصلی و نام‌های جایگزین برای هر رزومه، دو پوستهٔ قابل انتخاب و صندوق پیام متصل به صاحب رزومه پیاده‌سازی شده‌اند. پروفایل مدیر قبلی در `/` حفظ شده و رزومه‌های مشتریان در `/u/{slug}` قرار می‌گیرند. اتصال ربات‌های تلگرام و بله هنوز باقی مانده و به توکن و تنظیمات webhook نیاز دارد؛ جزئیات و وضعیت در ADR-001 و ADR-003 ثبت شده‌اند.
