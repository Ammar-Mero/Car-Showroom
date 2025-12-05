// قاعدة البيانات
const database = {
    employees: [
        { id: 1, firstName: "محمد", lastName: "خالد", position: "مدير مبيعات", phone: "01011112233", birthDate: "1985-05-10", salary: 110000, hireDate: "2018-01-15" },
        { id: 2, firstName: "نوره", lastName: "أحمد", position: "محاسب", phone: "01155556677", birthDate: "1990-11-25", salary: 92000, hireDate: "2020-03-20" },
        { id: 3, firstName: "يوسف", lastName: "محمود", position: "فني صيانة", phone: "01233334455", birthDate: "1988-03-01", salary: 85000, hireDate: "2017-07-01" },
        { id: 4, firstName: "مريم", lastName: "حسين", position: "خدمة عملاء", phone: "01588889900", birthDate: "1995-09-12", salary: 68000, hireDate: "2022-04-10" },
        { id: 5, firstName: "طارق", lastName: "السيد", position: "مشرف معرض", phone: "01044445566", birthDate: "1982-12-30", salary: 105000, hireDate: "2015-11-05" }
    ],
    
    customers: [
        { id: 1, firstName: "خالد", lastName: "محمد", nationalId: "11011112233", street: "شارع الأهرام 12", city: "الإسماعيلية", governorate: "الإسماعيلية", phone: "01011112233", email: "khaled@corp.com", employeeId: 1 },
        { id: 2, firstName: "أحمد", lastName: "علي", nationalId: "11155556677", street: "شارع الحرية 3", city: "القاهرة", governorate: "القاهرة", phone: "01155556677", email: "ahmed.ali.a@mail.com", employeeId: 2 },
        { id: 3, firstName: "يوسف", lastName: "محمود", nationalId: "11233334455", street: "شارع النيل 5", city: "الجيزة", governorate: "الجيزة", phone: "01233334455", email: "yousef@mail.com", employeeId: 3 },
        { id: 4, firstName: "مريم", lastName: "حسين", nationalId: "11588889900", street: "شارع الورد 8", city: "المنصورة", governorate: "الدقهلية", phone: "01588889900", email: "mariam@mail.com", employeeId: 4 },
        { id: 5, firstName: "طارق", lastName: "السيد", nationalId: "11044445566", street: "شارع العبور 15", city: "القاهرة", governorate: "القاهرة", phone: "01044445566", email: "tarek@corp.com", employeeId: 5 }
    ],
    
    cars: [
        { id: 1, brand: "هيونداي", model: "النترا", year: 2022, color: "أسود", status: "مباع", price: 380000, employeeId: 1, image: null },
        { id: 2, brand: "مرسيدس", model: "C180", year: 2020, color: "أبيض", status: "متاح", price: 450000, employeeId: 2, image: null },
        { id: 3, brand: "أودي", model: "A4", year: 2019, color: "رمادي", status: "مباع", price: 550000, employeeId: 3, image: null },
        { id: 4, brand: "مرسيدس", model: "E200", year: 2021, color: "أزرق", status: "متاح", price: 750000, employeeId: 4, image: null },
        { id: 5, brand: "كاديلاك", model: "إسكاليد", year: 2018, color: "أسود", status: "مباع", price: 1200000, employeeId: 5, image: null },
        { id: 6, brand: "فورد", model: "فوكس", year: 2023, color: "أحمر", status: "متاح", price: 350000, employeeId: 1, image: null },
        { id: 7, brand: "مرسيدس", model: "A200", year: 2022, color: "أحمر", status: "متاح", price: 450000, employeeId: 2, image: null },
        { id: 8, brand: "بي إم دبليو", model: "520i", year: 2017, color: "فضي", status: "مباع", price: 420000, employeeId: 3, image: null },
        { id: 9, brand: "دودج", model: "تشالنجر", year: 2021, color: "برتقالي", status: "متاح", price: 450000, employeeId: 4, image: null },
        { id: 10, brand: "جيلي", model: "إمبراند", year: 2022, color: "أزرق", status: "مباع", price: 250000, employeeId: 5, image: null }
    ],
    
    sales: [
        { id: 1, date: "2024-05-20", totalAmount: 385000, employeeId: 1, customerId: 1, carId: 1, notes: "عملية نقدية" },
        { id: 2, date: "2024-06-15", totalAmount: 450000, employeeId: 2, customerId: 2, carId: 7, notes: "تم السداد عبر البنك" },
        { id: 3, date: "2024-11-01", totalAmount: 550000, employeeId: 3, customerId: 3, carId: 3, notes: "" },
        { id: 4, date: "2024-01-10", totalAmount: 760000, employeeId: 4, customerId: 4, carId: 4, notes: "دفعة أولى" },
        { id: 5, date: "2024-02-28", totalAmount: 1250000, employeeId: 5, customerId: 5, carId: 5, notes: "تم السداد كاملاً" }
    ],
    
    payments: [
        { id: 1, amount: 385000, method: "تحويل بنكي", date: "2024-05-20", customerId: 1, carId: 1, details: "تم التحويل من بنك مصر" },
        { id: 2, amount: 450000, method: "نقدي", date: "2024-06-15", customerId: 2, carId: 7, details: "دفعة نقدية بالكامل" },
        { id: 3, amount: 550000, method: "فيزا", date: "2024-11-01", customerId: 3, carId: 3, details: "بطاقة فيزا - بنك القاهرة" },
        { id: 4, amount: 760000, method: "ماستر كارد", date: "2024-01-10", customerId: 4, carId: 4, details: "بطاقة ماستركارد - البنك الأهلي" },
        { id: 5, amount: 1250000, method: "شيك", date: "2024-02-28", customerId: 5, carId: 5, details: "شيك مصدق من البنك التجاري" }
    ],
    
    promotions: [
        { id: 1, description: "تخفيضات العيد", discount: 10, startDate: "2024-12-01", endDate: "2024-12-31", employeeId: 1, carId: 1 },
        { id: 2, description: "تصفية الربيع", discount: 15, startDate: "2024-03-01", endDate: "2024-03-31", employeeId: 2, carId: 7 },
        { id: 3, description: "تصفية نهاية العام", discount: 25, startDate: "2023-11-15", endDate: "2023-12-30", employeeId: 3, carId: 3 },
        { id: 4, description: "عرض حصري", discount: 5, startDate: "2024-07-20", endDate: "2024-08-05", employeeId: 4, carId: 4 },
        { id: 5, description: "عرض الجمعة السوداء", discount: 30, startDate: "2024-11-29", endDate: "2024-12-02", employeeId: 5, carId: 5 }
    ]
};

// المتغيرات العامة
let currentEditId = null;
let currentEditType = null;
let charts = {};
let currentView = 'cards';
let isDarkMode = localStorage.getItem('darkMode') === 'true';
let carImages = {}; // تخزين الصور كـ base64
let notifications = [
    { id: 1, type: 'info', icon: 'fa-info-circle', iconColor: '#1abc9c', title: 'مرحبًا بك في النظام', message: 'تم تحميل النظام بنجاح', time: 'الآن', read: false },
    { id: 2, type: 'warning', icon: 'fa-exclamation-triangle', iconColor: '#f39c12', title: 'سيارات قليلة المخزون', message: 'فقط 3 سيارات متبقية من نوع مرسيدس', time: 'قبل 5 دقائق', read: false },
    { id: 3, type: 'success', icon: 'fa-check-circle', iconColor: '#27ae60', title: 'عملية بيع ناجحة', message: 'تم بيع سيارة هيونداي النترا بنجاح', time: 'قبل 30 دقيقة', read: false }
];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadDashboard();
    setupEventListeners();
    updateNotificationBadge();
});

function initializeApp() {
    // تعيين التاريخ الحالي
    const today = new Date();
    const formattedDate = today.toLocaleDateString('ar-EG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    document.getElementById('currentDate').textContent = formattedDate;
    
    // استعادة حالة القائمة الجانبية
    const isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isSidebarCollapsed) {
        document.querySelector('.sidebar').classList.add('collapsed');
        document.querySelector('.main-content').classList.add('expanded');
    }
    
    // تعيين الوضع الداكن
    if (isDarkMode) {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        document.querySelector('#themeToggle i').className = 'fas fa-sun';
    }
    
    // تعبئة الخيارات المنسدلة
    populateDropdowns();
    
    // تحميل الصور المحفوظة
    loadCarImages();
}

function setupEventListeners() {
    // القائمة الجانبية
    document.getElementById('sidebarToggle').addEventListener('click', toggleSidebar);
    document.getElementById('menuToggle').addEventListener('click', toggleMobileSidebar);
    
    // التنقل بين الأقسام
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            switchSection(target);
        });
    });
    
    // زر تغيير الثيم
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    // البحث العام
    document.getElementById('globalSearch').addEventListener('input', function(e) {
        if (e.target.value.length > 2) {
            performGlobalSearch(e.target.value);
        }
    });
    
    // أزرار الإضافة
    document.getElementById('addEmployeeBtn').addEventListener('click', () => showAddModal('employee'));
    document.getElementById('addCustomerBtn').addEventListener('click', () => showAddModal('customer'));
    document.getElementById('addCarBtn').addEventListener('click', () => showAddModal('car'));
    document.getElementById('addSaleBtn').addEventListener('click', () => showAddModal('sale'));
    document.getElementById('addPaymentBtn').addEventListener('click', () => showAddModal('payment'));
    document.getElementById('addPromotionBtn').addEventListener('click', () => showAddModal('promotion'));
    
    // أزرار الحفظ
    document.getElementById('saveEmployeeBtn').addEventListener('click', saveEmployee);
    document.getElementById('saveCustomerBtn').addEventListener('click', saveCustomer);
    document.getElementById('saveCarBtn').addEventListener('click', saveCar);
    document.getElementById('saveSaleBtn').addEventListener('click', saveSale);
    document.getElementById('savePaymentBtn').addEventListener('click', savePayment);
    document.getElementById('savePromotionBtn').addEventListener('click', savePromotion);
    
    // أزرار الإلغاء
    document.getElementById('cancelEmployeeBtn').addEventListener('click', () => closeModal('employeeModal'));
    document.getElementById('cancelCustomerBtn').addEventListener('click', () => closeModal('customerModal'));
    document.getElementById('cancelCarBtn').addEventListener('click', () => closeModal('carModal'));
    document.getElementById('cancelSaleBtn').addEventListener('click', () => closeModal('saleModal'));
    document.getElementById('cancelPaymentBtn').addEventListener('click', () => closeModal('paymentModal'));
    document.getElementById('cancelPromotionBtn').addEventListener('click', () => closeModal('promotionModal'));
    document.getElementById('cancelDeleteBtn').addEventListener('click', () => closeModal('confirmModal'));
    
    // أزرار الإغلاق
    document.getElementById('closeEmployeeModal').addEventListener('click', () => closeModal('employeeModal'));
    document.getElementById('closeCustomerModal').addEventListener('click', () => closeModal('customerModal'));
    document.getElementById('closeCarModal').addEventListener('click', () => closeModal('carModal'));
    document.getElementById('closeSaleModal').addEventListener('click', () => closeModal('saleModal'));
    document.getElementById('closePaymentModal').addEventListener('click', () => closeModal('paymentModal'));
    document.getElementById('closePromotionModal').addEventListener('click', () => closeModal('promotionModal'));
    document.getElementById('closeConfirmModal').addEventListener('click', () => closeModal('confirmModal'));
    
    // تأكيد الحذف
    document.getElementById('confirmDeleteBtn').addEventListener('click', confirmDelete);
    
    // البحث والتصفية
    document.getElementById('filterEmployeesBtn').addEventListener('click', loadEmployees);
    document.getElementById('filterCustomersBtn').addEventListener('click', loadCustomers);
    document.getElementById('filterCarsBtn').addEventListener('click', loadCars);
    document.getElementById('filterPaymentsBtn').addEventListener('click', loadPayments);
    document.getElementById('searchSalesBtn').addEventListener('click', searchSalesByDate);
    document.getElementById('clearSaleFilterBtn').addEventListener('click', clearSaleFilter);
    document.getElementById('filterPromotionsBtn').addEventListener('click', loadPromotions);
    
    // حدث Enter في البحث
    document.getElementById('employeeSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loadEmployees();
    });
    document.getElementById('customerSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loadCustomers();
    });
    document.getElementById('carSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loadCars();
    });
    document.getElementById('paymentSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loadPayments();
    });
    
    // تبديل العرض
    document.getElementById('cardsViewBtn').addEventListener('click', () => switchView('cards'));
    document.getElementById('tableViewBtn').addEventListener('click', () => switchView('table'));
    
    // التقارير
    document.getElementById('generateReportBtn').addEventListener('click', generateReport);
    document.getElementById('exportPDF').addEventListener('click', exportToPDF);
    document.getElementById('exportExcel').addEventListener('click', exportToExcel);
    document.getElementById('exportReport').addEventListener('click', downloadReport);
    
    // الإشعارات
    document.getElementById('notificationBtn').addEventListener('click', toggleNotifications);
    document.getElementById('markAllRead').addEventListener('click', markAllNotificationsAsRead);
    
    // رفع صورة السيارة
    document.getElementById('carImage').addEventListener('change', handleImageUpload);
    
    // إغلاق النوافذ المنبثقة بالنقر خارجها
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.classList.remove('active');
        }
        
        // إغلاق الإشعارات
        const notificationContainer = document.getElementById('notificationContainer');
        const notificationBtn = document.getElementById('notificationBtn');
        if (notificationContainer.classList.contains('active') &&
            !notificationContainer.contains(e.target) &&
            !notificationBtn.contains(e.target)) {
            notificationContainer.classList.remove('active');
        }
    });
    
    // إغلاق بالنقر على زر الهروب
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // تحديث حجم الرسوم البيانية عند تغيير حجم النافذة
    window.addEventListener('resize', debounce(() => {
        if (charts.salesChart) charts.salesChart.resize();
        if (charts.brandsChart) charts.brandsChart.resize();
        if (charts.salesDistributionChart) charts.salesDistributionChart.resize();
        if (charts.employeePerformanceChart) charts.employeePerformanceChart.resize();
    }, 250));
}

// ========== وظائف القائمة الجانبية ==========
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('expanded');
    
    localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
}

function toggleMobileSidebar() {
    document.querySelector('.sidebar').classList.toggle('active');
}

function switchSection(sectionId) {
    // تحديث القائمة الجانبية
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    document.querySelector(`[data-target="${sectionId}"]`).classList.add('active');
    
    // إخفاء جميع الأقسام
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId).classList.add('active');
    
    // تحميل البيانات
    switch(sectionId) {
        case 'dashboard': loadDashboard(); break;
        case 'employees': loadEmployees(); break;
        case 'customers': loadCustomers(); break;
        case 'cars': loadCars(); break;
        case 'sales': loadSales(); break;
        case 'payments': loadPayments(); break;
        case 'promotions': loadPromotions(); break;
        case 'reports': loadReports(); break;
    }
    
    // إغلاق القائمة على الهاتف
    if (window.innerWidth <= 992) {
        document.querySelector('.sidebar').classList.remove('active');
    }
}

// ========== وظائف الوضع الداكن ==========
function toggleTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (document.body.classList.contains('light-mode')) {
        // التبديل إلى الوضع الداكن
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        icon.className = 'fas fa-sun';
        isDarkMode = true;
    } else {
        // التبديل إلى الوضع الفاتح
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        icon.className = 'fas fa-moon';
        isDarkMode = false;
    }
    
    localStorage.setItem('darkMode', isDarkMode);
    
    // تحديث ألوان الرسوم البيانية
    setTimeout(() => {
        if (charts.salesChart) {
            charts.salesChart.destroy();
            loadCharts();
        }
    }, 100);
}

// ========== تعبئة الخيارات المنسدلة ==========
function populateDropdowns() {
    // الموظفون
    const employeeSelects = document.querySelectorAll('#custEmployeeId, #carEmployeeId, #saleEmployeeId, #promotionEmployeeId, #saleEmployeeFilter');
    employeeSelects.forEach(select => {
        select.innerHTML = '<option value="">اختر الموظف</option>';
        database.employees.forEach(emp => {
            const option = document.createElement('option');
            option.value = emp.id;
            option.textContent = `${emp.firstName} ${emp.lastName} - ${emp.position}`;
            select.appendChild(option);
        });
    });
    
    // العملاء
    const customerSelects = document.querySelectorAll('#saleCustomerId, #paymentCustomerId');
    customerSelects.forEach(select => {
        select.innerHTML = '<option value="">اختر العميل</option>';
        database.customers.forEach(cust => {
            const option = document.createElement('option');
            option.value = cust.id;
            option.textContent = `${cust.firstName} ${cust.lastName} - ${cust.phone}`;
            select.appendChild(option);
        });
    });
    
    // السيارات
    const carSelects = document.querySelectorAll('#saleCarId, #paymentCarId, #promotionCarId, #promotionCarFilter');
    carSelects.forEach(select => {
        select.innerHTML = '<option value="">اختر السيارة</option>';
        database.cars.forEach(car => {
            const option = document.createElement('option');
            option.value = car.id;
            option.textContent = `${car.brand} ${car.model} - ${car.year}`;
            select.appendChild(option);
        });
    });
    
    // مدن العملاء
    const cityFilter = document.getElementById('customerCityFilter');
    const cities = [...new Set(database.customers.map(c => c.city))];
    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });
    
    // ماركات السيارات
    const brandFilter = document.getElementById('carBrandFilter');
    const brands = [...new Set(database.cars.map(c => c.brand))];
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandFilter.appendChild(option);
    });
}

// ========== لوحة التحكم ==========
function loadDashboard() {
    // تحديث الإحصائيات
    document.getElementById('totalSales').textContent = database.sales.length;
    
    const totalRevenue = database.sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    document.getElementById('totalRevenue').textContent = formatCurrency(totalRevenue);
    
    const availableCars = database.cars.filter(car => car.status === 'متاح').length;
    document.getElementById('availableCars').textContent = availableCars;
    
    document.getElementById('totalCustomers').textContent = database.customers.length;
    
    // تحديث النشاط الأخير
    updateRecentActivity();
    
    // تحميل الرسوم البيانية
    loadCharts();
}

function updateRecentActivity() {
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '';
    
    const activities = [
        { type: 'sale', icon: 'fa-shopping-cart', iconColor: '#27ae60', title: 'عملية بيع جديدة', message: 'تم بيع سيارة مرسيدس C180', time: 'منذ 5 دقائق' },
        { type: 'car', icon: 'fa-car', iconColor: '#3498db', title: 'سيارة جديدة', message: 'تم إضافة سيارة فورد فوكس 2023', time: 'منذ ساعة' },
        { type: 'customer', icon: 'fa-user-plus', iconColor: '#9b59b6', title: 'عميل جديد', message: 'تم تسجيل عميل جديد: أحمد محمد', time: 'منذ 3 ساعات' },
        { type: 'payment', icon: 'fa-credit-card', iconColor: '#2ecc71', title: 'دفعة نقدية', message: 'تم استلام دفعة بقيمة $450,000', time: 'منذ 5 ساعات' }
    ];
    
    activities.forEach(activity => {
        const item = document.createElement('div');
        item.className = 'activity-item';
        item.innerHTML = `
            <div class="activity-icon" style="background: ${activity.iconColor}">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-info">
                <h4>${activity.title}</h4>
                <p>${activity.message}</p>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        activityList.appendChild(item);
    });
}

function loadCharts() {
    // نسبة المبيعات حسب النوع
    const salesCtx = document.getElementById('salesChart').getContext('2d');
    if (charts.salesChart) charts.salesChart.destroy();
    
    const soldCars = database.cars.filter(car => car.status === 'مباع').length;
    const availableCars = database.cars.filter(car => car.status === 'متاح').length;
    const reservedCars = database.cars.filter(car => car.status === 'محجوز').length;
    const totalCars = soldCars + availableCars + reservedCars;
    
    // حساب النسب المئوية
    const soldPercentage = totalCars > 0 ? Math.round((soldCars / totalCars) * 100) : 0;
    const availablePercentage = totalCars > 0 ? Math.round((availableCars / totalCars) * 100) : 0;
    const reservedPercentage = totalCars > 0 ? Math.round((reservedCars / totalCars) * 100) : 0;
    
    charts.salesChart = new Chart(salesCtx, {
        type: 'doughnut',
        data: {
            labels: ['مباع', 'متاح', 'محجوز'],
            datasets: [{
                data: [soldCars, availableCars, reservedCars],
                backgroundColor: ['#27ae60', '#3498db', '#f39c12'],
                borderWidth: 2,
                borderColor: isDarkMode ? '#2c3e50' : '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        },
                        color: isDarkMode ? '#fff' : '#333'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label;
                            const value = context.raw;
                            const percentage = context.parsed;
                            return `${label}: ${value} سيارة (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '75%'
        }
    });
    
    // إضافة النسب إلى وسيط الدائرة
    document.getElementById('salesChartPercentage').innerHTML = `
        <div class="percentage-value">${soldPercentage}%</div>
        <div class="percentage-label">نسبة المبيعات</div>
    `;
    
    // توزيع الماركات
    const brandsCtx = document.getElementById('brandsChart').getContext('2d');
    if (charts.brandsChart) charts.brandsChart.destroy();
    
    const brandCounts = {};
    database.cars.forEach(car => {
        brandCounts[car.brand] = (brandCounts[car.brand] || 0) + 1;
    });
    
    const brands = Object.keys(brandCounts);
    const counts = Object.values(brandCounts);
    const totalBrandCars = counts.reduce((a, b) => a + b, 0);
    
    // اختيار ألوان مختلفة لكل ماركة
    const brandColors = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22'];
    
    charts.brandsChart = new Chart(brandsCtx, {
        type: 'pie',
        data: {
            labels: brands,
            datasets: [{
                data: counts,
                backgroundColor: brands.map((_, i) => brandColors[i % brandColors.length]),
                borderWidth: 2,
                borderColor: isDarkMode ? '#2c3e50' : '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 12,
                        font: {
                            size: 11
                        },
                        color: isDarkMode ? '#fff' : '#333'
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const percentage = Math.round((context.raw / totalBrandCars) * 100);
                            return `${context.label}: ${context.raw} سيارة (${percentage}%)`;
                        }
                    }
                }
            }
        }
    });
    
    // إضافة النسبة المئوية للماركة الرئيسية
    if (counts.length > 0) {
        const maxCount = Math.max(...counts);
        const maxIndex = counts.indexOf(maxCount);
        const maxPercentage = Math.round((maxCount / totalBrandCars) * 100);
        
        document.getElementById('brandsChartPercentage').innerHTML = `
            <div class="percentage-value">${maxPercentage}%</div>
            <div class="percentage-label">${brands[maxIndex]}</div>
        `;
    }
}

// ========== إدارة الموظفين ==========
function loadEmployees() {
    const tableBody = document.getElementById('employeesTableBody');
    const searchTerm = document.getElementById('employeeSearch').value.toLowerCase();
    const positionFilter = document.getElementById('employeePositionFilter').value;
    
    let filteredEmployees = database.employees.filter(employee => {
        const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm) || 
                             employee.phone.includes(searchTerm) ||
                             employee.position.toLowerCase().includes(searchTerm);
        const matchesPosition = !positionFilter || employee.position === positionFilter;
        
        return matchesSearch && matchesPosition;
    });
    
    tableBody.innerHTML = '';
    
    if (filteredEmployees.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-users text-muted mb-2 d-block" style="font-size: 2rem;"></i>
                    لا يوجد موظفون مطابقون لمعايير البحث
                </td>
            </tr>
        `;
        return;
    }
    
    filteredEmployees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.firstName} ${employee.lastName}</td>
            <td><span class="badge badge-primary">${employee.position}</span></td>
            <td>${employee.phone}</td>
            <td class="text-success">${formatCurrency(employee.salary)}</td>
            <td>${formatDate(employee.hireDate)}</td>
            <td>
                <button class="btn-action btn-view" onclick="viewItem('employee', ${employee.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('employee', ${employee.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('employee', ${employee.id}, '${employee.firstName} ${employee.lastName}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ========== نماذج الإضافة/التعديل ==========
function showAddModal(type) {
    currentEditId = null;
    currentEditType = type;
    
    const modalId = `${type}Modal`;
    const modal = document.getElementById(modalId);
    const title = document.getElementById(`${type}ModalTitle`);
    
    title.textContent = `إضافة ${getTypeName(type)} جديد`;
    modal.classList.add('active');
    
    // تعيين القيم الافتراضية
    if (type === 'employee') {
        document.getElementById('empHireDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('empBirthDate').value = '1990-01-01';
    } else if (type === 'sale') {
        document.getElementById('saleDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('saleTotalAmount').value = '';
    } else if (type === 'payment') {
        document.getElementById('paymentDate').value = new Date().toISOString().split('T')[0];
        document.getElementById('paymentDetails').value = '';
    } else if (type === 'promotion') {
        const today = new Date();
        document.getElementById('promotionStartDate').value = today.toISOString().split('T')[0];
        const endDate = new Date(today);
        endDate.setDate(today.getDate() + 30);
        document.getElementById('promotionEndDate').value = endDate.toISOString().split('T')[0];
    } else if (type === 'car') {
        // إعادة تعيين معاينة الصورة
        document.getElementById('imagePreview').style.display = 'none';
        document.getElementById('carImage').value = '';
    }
}

function editItem(type, id) {
    currentEditId = id;
    currentEditType = type;
    
    const item = database[`${type}s`].find(item => item.id === id);
    if (!item) return;
    
    const modalId = `${type}Modal`;
    const modal = document.getElementById(modalId);
    const title = document.getElementById(`${type}ModalTitle`);
    
    title.textContent = `تعديل ${getTypeName(type)}`;
    modal.classList.add('active');
    
    // تعبئة النموذج
    switch(type) {
        case 'employee':
            document.getElementById('empFirstName').value = item.firstName;
            document.getElementById('empLastName').value = item.lastName;
            document.getElementById('empPosition').value = item.position;
            document.getElementById('empPhone').value = item.phone;
            document.getElementById('empBirthDate').value = item.birthDate;
            document.getElementById('empHireDate').value = item.hireDate;
            document.getElementById('empSalary').value = item.salary;
            break;
            
        case 'customer':
            document.getElementById('custFirstName').value = item.firstName;
            document.getElementById('custLastName').value = item.lastName;
            document.getElementById('custNationalId').value = item.nationalId;
            document.getElementById('custStreet').value = item.street;
            document.getElementById('custCity').value = item.city;
            document.getElementById('custGovernorate').value = item.governorate;
            document.getElementById('custPhone').value = item.phone;
            document.getElementById('custEmail').value = item.email;
            document.getElementById('custEmployeeId').value = item.employeeId;
            break;
            
        case 'car':
            document.getElementById('carBrand').value = item.brand;
            document.getElementById('carModel').value = item.model;
            document.getElementById('carYear').value = item.year;
            document.getElementById('carColor').value = item.color;
            document.getElementById('carStatus').value = item.status;
            document.getElementById('carPrice').value = item.price;
            document.getElementById('carEmployeeId').value = item.employeeId;
            
            // عرض صورة السيارة إذا كانت موجودة
            if (carImages[id]) {
                document.getElementById('imagePreview').style.display = 'block';
                document.getElementById('previewImage').src = carImages[id];
            } else {
                document.getElementById('imagePreview').style.display = 'none';
            }
            break;
            
        case 'sale':
            document.getElementById('saleDate').value = item.date;
            document.getElementById('saleCustomerId').value = item.customerId;
            document.getElementById('saleCarId').value = item.carId;
            document.getElementById('saleEmployeeId').value = item.employeeId;
            document.getElementById('saleTotalAmount').value = item.totalAmount;
            document.getElementById('saleNotes').value = item.notes || '';
            break;
            
        case 'payment':
            document.getElementById('paymentAmount').value = item.amount;
            document.getElementById('paymentMethod').value = item.method;
            document.getElementById('paymentDate').value = item.date;
            document.getElementById('paymentCustomerId').value = item.customerId;
            document.getElementById('paymentCarId').value = item.carId;
            document.getElementById('paymentDetails').value = item.details || '';
            break;
            
        case 'promotion':
            document.getElementById('promotionDescription').value = item.description;
            document.getElementById('promotionDiscount').value = item.discount;
            document.getElementById('promotionStartDate').value = item.startDate;
            document.getElementById('promotionEndDate').value = item.endDate;
            document.getElementById('promotionCarId').value = item.carId;
            document.getElementById('promotionEmployeeId').value = item.employeeId;
            break;
    }
}

// ========== وظائف الحفظ ==========
function saveEmployee() {
    const form = document.getElementById('employeeForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const employeeData = {
        firstName: document.getElementById('empFirstName').value,
        lastName: document.getElementById('empLastName').value,
        position: document.getElementById('empPosition').value,
        phone: document.getElementById('empPhone').value,
        birthDate: document.getElementById('empBirthDate').value,
        hireDate: document.getElementById('empHireDate').value,
        salary: parseFloat(document.getElementById('empSalary').value)
    };
    
    if (currentEditId) {
        // تحديث
        const index = database.employees.findIndex(e => e.id === currentEditId);
        if (index !== -1) {
            database.employees[index] = { ...database.employees[index], ...employeeData };
            showNotification('تم تحديث بيانات الموظف بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.employees.map(e => e.id), 0) + 1;
        database.employees.push({
            id: newId,
            ...employeeData
        });
        showNotification('تم إضافة الموظف بنجاح', 'success');
    }
    
    closeModal('employeeModal');
    loadEmployees();
    loadDashboard();
    populateDropdowns();
}

function saveCustomer() {
    const form = document.getElementById('customerForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const customerData = {
        firstName: document.getElementById('custFirstName').value,
        lastName: document.getElementById('custLastName').value,
        nationalId: document.getElementById('custNationalId').value,
        street: document.getElementById('custStreet').value,
        city: document.getElementById('custCity').value,
        governorate: document.getElementById('custGovernorate').value,
        phone: document.getElementById('custPhone').value,
        email: document.getElementById('custEmail').value,
        employeeId: parseInt(document.getElementById('custEmployeeId').value)
    };
    
    if (currentEditId) {
        // تحديث
        const index = database.customers.findIndex(c => c.id === currentEditId);
        if (index !== -1) {
            database.customers[index] = { ...database.customers[index], ...customerData };
            showNotification('تم تحديث بيانات العميل بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.customers.map(c => c.id), 0) + 1;
        database.customers.push({
            id: newId,
            ...customerData
        });
        showNotification('تم إضافة العميل بنجاح', 'success');
    }
    
    closeModal('customerModal');
    loadCustomers();
    loadDashboard();
    populateDropdowns();
}

function saveCar() {
    const form = document.getElementById('carForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const carData = {
        brand: document.getElementById('carBrand').value,
        model: document.getElementById('carModel').value,
        year: parseInt(document.getElementById('carYear').value),
        color: document.getElementById('carColor').value,
        status: document.getElementById('carStatus').value,
        price: parseFloat(document.getElementById('carPrice').value),
        employeeId: parseInt(document.getElementById('carEmployeeId').value)
    };
    
    if (currentEditId) {
        // تحديث
        const index = database.cars.findIndex(c => c.id === currentEditId);
        if (index !== -1) {
            database.cars[index] = { ...database.cars[index], ...carData };
            
            // حفظ الصورة إذا تم رفعها
            const imageFile = document.getElementById('carImage').files[0];
            if (imageFile) {
                saveCarImage(currentEditId, imageFile);
            }
            
            showNotification('تم تحديث بيانات السيارة بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.cars.map(c => c.id), 0) + 1;
        database.cars.push({
            id: newId,
            ...carData,
            image: null
        });
        
        // حفظ الصورة إذا تم رفعها
        const imageFile = document.getElementById('carImage').files[0];
        if (imageFile) {
            saveCarImage(newId, imageFile);
        }
        
        showNotification('تم إضافة السيارة بنجاح', 'success');
    }
    
    closeModal('carModal');
    loadCars();
    loadDashboard();
    populateDropdowns();
}

function saveSale() {
    const form = document.getElementById('saleForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const saleData = {
        date: document.getElementById('saleDate').value,
        customerId: parseInt(document.getElementById('saleCustomerId').value),
        carId: parseInt(document.getElementById('saleCarId').value),
        employeeId: parseInt(document.getElementById('saleEmployeeId').value),
        totalAmount: parseFloat(document.getElementById('saleTotalAmount').value),
        notes: document.getElementById('saleNotes').value
    };
    
    // تحديث حالة السيارة إلى "مباع"
    const carIndex = database.cars.findIndex(c => c.id === saleData.carId);
    if (carIndex !== -1) {
        database.cars[carIndex].status = 'مباع';
    }
    
    if (currentEditId) {
        // تحديث
        const index = database.sales.findIndex(s => s.id === currentEditId);
        if (index !== -1) {
            database.sales[index] = { ...database.sales[index], ...saleData };
            showNotification('تم تحديث عملية البيع بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.sales.map(s => s.id), 0) + 1;
        database.sales.push({
            id: newId,
            ...saleData
        });
        showNotification('تم إضافة عملية البيع بنجاح', 'success');
    }
    
    closeModal('saleModal');
    loadSales();
    loadCars();
    loadDashboard();
}

function savePayment() {
    const form = document.getElementById('paymentForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const paymentData = {
        amount: parseFloat(document.getElementById('paymentAmount').value),
        method: document.getElementById('paymentMethod').value,
        date: document.getElementById('paymentDate').value,
        customerId: parseInt(document.getElementById('paymentCustomerId').value),
        carId: parseInt(document.getElementById('paymentCarId').value),
        details: document.getElementById('paymentDetails').value
    };
    
    if (currentEditId) {
        // تحديث
        const index = database.payments.findIndex(p => p.id === currentEditId);
        if (index !== -1) {
            database.payments[index] = { ...database.payments[index], ...paymentData };
            showNotification('تم تحديث بيانات الدفعة بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.payments.map(p => p.id), 0) + 1;
        database.payments.push({
            id: newId,
            ...paymentData
        });
        showNotification('تم إضافة الدفعة بنجاح', 'success');
    }
    
    closeModal('paymentModal');
    loadPayments();
    loadDashboard();
}

function savePromotion() {
    const form = document.getElementById('promotionForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const promotionData = {
        description: document.getElementById('promotionDescription').value,
        discount: parseFloat(document.getElementById('promotionDiscount').value),
        startDate: document.getElementById('promotionStartDate').value,
        endDate: document.getElementById('promotionEndDate').value,
        carId: parseInt(document.getElementById('promotionCarId').value),
        employeeId: parseInt(document.getElementById('promotionEmployeeId').value)
    };
    
    if (currentEditId) {
        // تحديث
        const index = database.promotions.findIndex(p => p.id === currentEditId);
        if (index !== -1) {
            database.promotions[index] = { ...database.promotions[index], ...promotionData };
            showNotification('تم تحديث بيانات العرض بنجاح', 'success');
        }
    } else {
        // إضافة
        const newId = Math.max(...database.promotions.map(p => p.id), 0) + 1;
        database.promotions.push({
            id: newId,
            ...promotionData
        });
        showNotification('تم إضافة العرض بنجاح', 'success');
    }
    
    closeModal('promotionModal');
    loadPromotions();
    loadDashboard();
}

// ========== إدارة العملاء ==========
function loadCustomers() {
    const tableBody = document.getElementById('customersTableBody');
    const searchTerm = document.getElementById('customerSearch').value.toLowerCase();
    const cityFilter = document.getElementById('customerCityFilter').value;
    
    let filteredCustomers = database.customers.filter(customer => {
        const fullName = `${customer.firstName} ${customer.lastName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm) || 
                             customer.phone.includes(searchTerm) ||
                             customer.email.toLowerCase().includes(searchTerm) ||
                             customer.nationalId.includes(searchTerm);
        const matchesCity = !cityFilter || customer.city === cityFilter;
        
        return matchesSearch && matchesCity;
    });
    
    tableBody.innerHTML = '';
    
    if (filteredCustomers.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-user-friends text-muted mb-2 d-block" style="font-size: 2rem;"></i>
                    لا يوجد عملاء مطابقون لمعايير البحث
                </td>
            </tr>
        `;
        return;
    }
    
    filteredCustomers.forEach(customer => {
        const employee = database.employees.find(e => e.id === customer.employeeId);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.firstName} ${customer.lastName}</td>
            <td>${customer.nationalId}</td>
            <td>${customer.city}</td>
            <td>${customer.phone}</td>
            <td>${customer.email}</td>
            <td>
                <button class="btn-action btn-view" onclick="viewItem('customer', ${customer.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('customer', ${customer.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('customer', ${customer.id}, '${customer.firstName} ${customer.lastName}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ========== إدارة السيارات ==========
function loadCars() {
    const searchTerm = document.getElementById('carSearch').value.toLowerCase();
    const statusFilter = document.getElementById('carStatusFilter').value;
    const brandFilter = document.getElementById('carBrandFilter').value;
    
    let filteredCars = database.cars.filter(car => {
        const carInfo = `${car.brand} ${car.model} ${car.color}`.toLowerCase();
        const matchesSearch = carInfo.includes(searchTerm) || 
                             car.year.toString().includes(searchTerm);
        const matchesStatus = !statusFilter || car.status === statusFilter;
        const matchesBrand = !brandFilter || car.brand === brandFilter;
        
        return matchesSearch && matchesStatus && matchesBrand;
    });
    
    if (currentView === 'cards') {
        loadCarsCards(filteredCars);
    } else {
        loadCarsTable(filteredCars);
    }
}

function loadCarsCards(cars) {
    const container = document.getElementById('cardsView');
    container.innerHTML = '';
    
    if (cars.length === 0) {
        container.innerHTML = `
            <div class="no-data">
                <i class="fas fa-car"></i>
                <p>لا توجد سيارات تطابق معايير البحث</p>
            </div>
        `;
        return;
    }
    
    cars.forEach(car => {
        const employee = database.employees.find(e => e.id === car.employeeId);
        const card = document.createElement('div');
        card.className = 'car-card';
        
        const statusClass = car.status === 'متاح' ? 'status-available' : 
                          car.status === 'مباع' ? 'status-sold' : 'status-reserved';
        
        // استخدام الصورة المحفوظة أو الرمز الافتراضي
        let carImageHTML = '<i class="fas fa-car"></i>';
        if (carImages[car.id]) {
            carImageHTML = `<img src="${carImages[car.id]}" alt="${car.brand} ${car.model}">`;
        }
        
        card.innerHTML = `
            <div class="car-image">
                ${carImageHTML}
            </div>
            <div class="car-info">
                <div class="car-title">
                    <h3>${car.brand} ${car.model}</h3>
                    <span class="car-status ${statusClass}">${car.status}</span>
                </div>
                <div class="car-details">
                    <div><i class="fas fa-calendar"></i> السنة: ${car.year}</div>
                    <div><i class="fas fa-palette"></i> اللون: ${car.color}</div>
                    <div><i class="fas fa-user-tie"></i> الموظف: ${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</div>
                </div>
                <div class="car-price">${formatCurrency(car.price)}</div>
                <div class="car-actions">
                    <button class="btn-action btn-view" onclick="viewItem('car', ${car.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn-action btn-edit" onclick="editItem('car', ${car.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-action btn-delete" onclick="showDeleteConfirm('car', ${car.id}, '${car.brand} ${car.model}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function loadCarsTable(cars) {
    const tableBody = document.getElementById('carsTableBody');
    tableBody.innerHTML = '';
    
    if (cars.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="8" class="text-center py-4">
                    <i class="fas fa-car text-muted mb-2 d-block" style="font-size: 2rem;"></i>
                    لا توجد سيارات مطابقة لمعايير البحث
                </td>
            </tr>
        `;
        return;
    }
    
    cars.forEach(car => {
        const employee = database.employees.find(e => e.id === car.employeeId);
        const statusClass = car.status === 'متاح' ? 'status-available' : 
                          car.status === 'مباع' ? 'status-sold' : 'status-reserved';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${car.id}</td>
            <td>${car.brand}</td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>${car.color}</td>
            <td><span class="car-status ${statusClass}">${car.status}</span></td>
            <td class="text-success">${formatCurrency(car.price)}</td>
            <td>
                <button class="btn-action btn-view" onclick="viewItem('car', ${car.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('car', ${car.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('car', ${car.id}, '${car.brand} ${car.model}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function switchView(view) {
    currentView = view;
    
    const cardsViewBtn = document.getElementById('cardsViewBtn');
    const tableViewBtn = document.getElementById('tableViewBtn');
    const cardsView = document.getElementById('cardsView');
    const tableView = document.getElementById('tableView');
    
    if (view === 'cards') {
        cardsViewBtn.classList.add('active');
        tableViewBtn.classList.remove('active');
        cardsView.style.display = 'grid';
        tableView.style.display = 'none';
    } else {
        tableViewBtn.classList.add('active');
        cardsViewBtn.classList.remove('active');
        tableView.style.display = 'block';
        cardsView.style.display = 'none';
    }
    
    loadCars();
}

// ========== إدارة المبيعات ==========
function loadSales() {
    const container = document.getElementById('salesCards');
    const noDataElement = document.getElementById('noSalesData');
    
    container.innerHTML = '';
    
    if (database.sales.length === 0) {
        noDataElement.style.display = 'block';
        updateSalesStats(0, 0, 0);
        return;
    }
    
    noDataElement.style.display = 'none';
    
    database.sales.forEach(sale => {
        const customer = database.customers.find(c => c.id === sale.customerId);
        const employee = database.employees.find(e => e.id === sale.employeeId);
        const car = database.cars.find(c => c.id === sale.carId);
        
        const card = document.createElement('div');
        card.className = 'sale-card';
        card.innerHTML = `
            <div class="sale-header">
                <span class="sale-id">عملية #${sale.id}</span>
                <span class="sale-date">${formatDate(sale.date)}</span>
            </div>
            <div class="sale-details">
                <div>
                    <span>العميل:</span>
                    <span>${customer ? customer.firstName + ' ' + customer.lastName : 'غير معروف'}</span>
                </div>
                <div>
                    <span>السيارة:</span>
                    <span>${car ? car.brand + ' ' + car.model : 'غير معروفة'}</span>
                </div>
                <div>
                    <span>الموظف:</span>
                    <span>${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</span>
                </div>
            </div>
            <div class="sale-amount">${formatCurrency(sale.totalAmount)}</div>
            <div class="car-actions">
                <button class="btn-action btn-view" onclick="viewItem('sale', ${sale.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('sale', ${sale.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('sale', ${sale.id}, 'عملية البيع #${sale.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
    
    // تحديث الإحصائيات
    const totalSales = database.sales.length;
    const totalAmount = database.sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const averageAmount = totalSales > 0 ? totalAmount / totalSales : 0;
    
    updateSalesStats(totalSales, totalAmount, averageAmount);
}

function searchSalesByDate() {
    const dateFilter = document.getElementById('saleDateFilter').value;
    if (!dateFilter) {
        showNotification('الرجاء اختيار تاريخ', 'warning');
        loadSales();
        return;
    }
    
    const filteredSales = database.sales.filter(sale => sale.date === dateFilter);
    const container = document.getElementById('salesCards');
    const noDataElement = document.getElementById('noSalesData');
    
    container.innerHTML = '';
    
    if (filteredSales.length === 0) {
        noDataElement.style.display = 'block';
        updateSalesStats(0, 0, 0);
        return;
    }
    
    noDataElement.style.display = 'none';
    
    filteredSales.forEach(sale => {
        const customer = database.customers.find(c => c.id === sale.customerId);
        const employee = database.employees.find(e => e.id === sale.employeeId);
        const car = database.cars.find(c => c.id === sale.carId);
        
        const card = document.createElement('div');
        card.className = 'sale-card';
        card.innerHTML = `
            <div class="sale-header">
                <span class="sale-id">عملية #${sale.id}</span>
                <span class="sale-date">${formatDate(sale.date)}</span>
            </div>
            <div class="sale-details">
                <div>
                    <span>العميل:</span>
                    <span>${customer ? customer.firstName + ' ' + customer.lastName : 'غير معروف'}</span>
                </div>
                <div>
                    <span>السيارة:</span>
                    <span>${car ? car.brand + ' ' + car.model : 'غير معروفة'}</span>
                </div>
                <div>
                    <span>الموظف:</span>
                    <span>${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</span>
                </div>
            </div>
            <div class="sale-amount">${formatCurrency(sale.totalAmount)}</div>
        `;
        container.appendChild(card);
    });
    
    // تحديث الإحصائيات
    const totalAmount = filteredSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const averageAmount = filteredSales.length > 0 ? totalAmount / filteredSales.length : 0;
    
    updateSalesStats(filteredSales.length, totalAmount, averageAmount);
}

function clearSaleFilter() {
    document.getElementById('saleDateFilter').value = '';
    loadSales();
}

function updateSalesStats(count, total, average) {
    document.getElementById('salesCount').textContent = count;
    document.getElementById('salesTotal').textContent = formatCurrency(total);
    document.getElementById('salesAverage').textContent = formatCurrency(average);
}

// ========== إدارة المدفوعات ==========
function loadPayments() {
    const tableBody = document.getElementById('paymentsTableBody');
    const searchTerm = document.getElementById('paymentSearch').value.toLowerCase();
    const methodFilter = document.getElementById('paymentMethodFilter').value;
    const dateFilter = document.getElementById('paymentDateFilter').value;
    
    let filteredPayments = database.payments.filter(payment => {
        const customer = database.customers.find(c => c.id === payment.customerId);
        const customerName = customer ? `${customer.firstName} ${customer.lastName}`.toLowerCase() : '';
        const matchesSearch = customerName.includes(searchTerm) || 
                             payment.amount.toString().includes(searchTerm) ||
                             payment.method.toLowerCase().includes(searchTerm);
        const matchesMethod = !methodFilter || payment.method === methodFilter;
        const matchesDate = !dateFilter || payment.date === dateFilter;
        
        return matchesSearch && matchesMethod && matchesDate;
    });
    
    tableBody.innerHTML = '';
    
    if (filteredPayments.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4">
                    <i class="fas fa-credit-card text-muted mb-2 d-block" style="font-size: 2rem;"></i>
                    لا توجد مدفوعات مطابقة لمعايير البحث
                </td>
            </tr>
        `;
        return;
    }
    
    filteredPayments.forEach(payment => {
        const customer = database.customers.find(c => c.id === payment.customerId);
        const car = database.cars.find(c => c.id === payment.carId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${payment.id}</td>
            <td class="text-success">${formatCurrency(payment.amount)}</td>
            <td><span class="badge badge-info">${payment.method}</span></td>
            <td>${formatDate(payment.date)}</td>
            <td>${customer ? customer.firstName + ' ' + customer.lastName : 'غير معروف'}</td>
            <td>${car ? car.brand + ' ' + car.model : 'غير معروفة'}</td>
            <td>
                <button class="btn-action btn-view" onclick="viewPaymentDetails(${payment.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('payment', ${payment.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('payment', ${payment.id}, 'الدفعة #${payment.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// ========== تفاصيل الدفع ==========
function viewPaymentDetails(id) {
    const payment = database.payments.find(p => p.id === id);
    if (!payment) return;
    
    const customer = database.customers.find(c => c.id === payment.customerId);
    const car = database.cars.find(c => c.id === payment.carId);
    
    const modal = document.getElementById('confirmModal');
    const message = document.getElementById('confirmMessage');
    
    const html = `
        <div class="payment-details-container">
            <h4 style="color: var(--accent-color); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-credit-card"></i> تفاصيل الدفع #${payment.id}
            </h4>
            <div class="payment-detail-item">
                <strong>المبلغ:</strong> ${formatCurrency(payment.amount)}
            </div>
            <div class="payment-detail-item">
                <strong>طريقة الدفع:</strong> ${payment.method}
            </div>
            <div class="payment-detail-item">
                <strong>تاريخ الدفع:</strong> ${formatDate(payment.date)}
            </div>
            <div class="payment-detail-item">
                <strong>العميل:</strong> ${customer ? customer.firstName + ' ' + customer.lastName : 'غير معروف'}
            </div>
            <div class="payment-detail-item">
                <strong>السيارة:</strong> ${car ? car.brand + ' ' + car.model : 'غير معروفة'}
            </div>
            <div class="payment-detail-item">
                <strong>تفاصيل إضافية:</strong><br>
                ${payment.details || 'لا توجد تفاصيل إضافية'}
            </div>
        </div>
    `;
    
    message.innerHTML = html;
    modal.classList.add('active');
}

// ========== إدارة العروض ==========
function loadPromotions() {
    const container = document.getElementById('promotionsCards');
    const noDataElement = document.getElementById('noPromotionsData');
    const statusFilter = document.getElementById('promotionStatusFilter').value;
    const carFilter = document.getElementById('promotionCarFilter').value;
    
    container.innerHTML = '';
    
    const today = new Date().toISOString().split('T')[0];
    
    let filteredPromotions = database.promotions.filter(promotion => {
        let status = '';
        if (promotion.startDate > today) {
            status = 'قادم';
        } else if (promotion.endDate < today) {
            status = 'منتهي';
        } else {
            status = 'نشط';
        }
        
        const matchesStatus = !statusFilter || status === statusFilter;
        const matchesCar = !carFilter || promotion.carId === parseInt(carFilter);
        
        return matchesStatus && matchesCar;
    });
    
    if (filteredPromotions.length === 0) {
        noDataElement.style.display = 'block';
        return;
    }
    
    noDataElement.style.display = 'none';
    
    filteredPromotions.forEach(promotion => {
        const employee = database.employees.find(e => e.id === promotion.employeeId);
        const car = database.cars.find(c => c.id === promotion.carId);
        
        const today = new Date().toISOString().split('T')[0];
        let status = '';
        if (promotion.startDate > today) {
            status = 'قادم';
        } else if (promotion.endDate < today) {
            status = 'منتهي';
        } else {
            status = 'نشط';
        }
        
        const statusClass = status === 'نشط' ? 'status-available' : 
                          status === 'منتهي' ? 'status-sold' : 'status-reserved';
        
        const card = document.createElement('div');
        card.className = 'promotion-card';
        card.innerHTML = `
            <div class="promotion-header">
                <span class="promotion-id">عرض #${promotion.id}</span>
                <span class="promotion-dates">${formatDate(promotion.startDate)} - ${formatDate(promotion.endDate)}</span>
            </div>
            <h4>${promotion.description}</h4>
            <div class="promotion-details">
                <div>
                    <span>الخصم:</span>
                    <span class="text-warning">${promotion.discount}%</span>
                </div>
                <div>
                    <span>السيارة:</span>
                    <span>${car ? car.brand + ' ' + car.model : 'غير معروفة'}</span>
                </div>
                <div>
                    <span>الموظف المسؤول:</span>
                    <span>${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</span>
                </div>
                <div>
                    <span>الحالة:</span>
                    <span class="${statusClass}">${status}</span>
                </div>
            </div>
            <div class="promotion-discount">${promotion.discount}%</div>
            <div class="car-actions">
                <button class="btn-action btn-view" onclick="viewItem('promotion', ${promotion.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" onclick="editItem('promotion', ${promotion.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" onclick="showDeleteConfirm('promotion', ${promotion.id}, 'العرض "${promotion.description}"')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// ========== التقارير ==========
function loadReports() {
    // رسم بياني لتوزيع المبيعات الشهري
    const salesDistributionCtx = document.getElementById('salesDistributionChart').getContext('2d');
    if (charts.salesDistributionChart) charts.salesDistributionChart.destroy();
    
    const salesByMonth = database.sales.reduce((acc, sale) => {
        const month = new Date(sale.date).getMonth() + 1;
        acc[month] = (acc[month] || 0) + 1;
        return acc;
    }, {});
    
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 
                   'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
    const salesData = months.map((_, i) => salesByMonth[i + 1] || 0);
    
    charts.salesDistributionChart = new Chart(salesDistributionCtx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [{
                label: 'عدد عمليات البيع',
                data: salesData,
                backgroundColor: '#3498db',
                borderColor: '#2980b9',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
    
    // رسم بياني لأداء الموظفين
    const employeePerformanceCtx = document.getElementById('employeePerformanceChart').getContext('2d');
    if (charts.employeePerformanceChart) charts.employeePerformanceChart.destroy();
    
    const employeeSales = {};
    database.sales.forEach(sale => {
        employeeSales[sale.employeeId] = (employeeSales[sale.employeeId] || 0) + sale.totalAmount;
    });
    
    const employeeNames = [];
    const employeeSalesData = [];
    
    database.employees.forEach(emp => {
        if (employeeSales[emp.id]) {
            employeeNames.push(`${emp.firstName} ${emp.lastName}`);
            employeeSalesData.push(employeeSales[emp.id]);
        }
    });
    
    charts.employeePerformanceChart = new Chart(employeePerformanceCtx, {
        type: 'bar',
        data: {
            labels: employeeNames,
            datasets: [{
                label: 'إجمالي المبيعات ($)',
                data: employeeSalesData,
                backgroundColor: '#2ecc71',
                borderColor: '#27ae60',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                }
            }
        }
    });
    
    // توليد التقرير
    generateReport();
}

function generateReport() {
    const monthFilter = document.getElementById('reportMonthFilter').value;
    const yearFilter = document.getElementById('reportYearFilter').value;
    
    let filteredSales = database.sales;
    
    if (monthFilter !== 'all') {
        filteredSales = filteredSales.filter(sale => {
            const saleMonth = new Date(sale.date).getMonth() + 1;
            return saleMonth.toString() === monthFilter;
        });
    }
    
    filteredSales = filteredSales.filter(sale => {
        const saleYear = new Date(sale.date).getFullYear();
        return saleYear.toString() === yearFilter;
    });
    
    const tableBody = document.getElementById('salesReportBody');
    tableBody.innerHTML = '';
    
    if (filteredSales.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4">
                    <i class="fas fa-chart-bar text-muted mb-2 d-block" style="font-size: 2rem;"></i>
                    لا توجد بيانات مبيعات في الفترة المحددة
                </td>
            </tr>
        `;
        
        // تحديث الملخص
        document.getElementById('reportTotalSales').textContent = formatCurrency(0);
        document.getElementById('reportSalesCount').textContent = 0;
        document.getElementById('reportAverageSale').textContent = formatCurrency(0);
        return;
    }
    
    filteredSales.forEach(sale => {
        const customer = database.customers.find(c => c.id === sale.customerId);
        const car = database.cars.find(c => c.id === sale.carId);
        const employee = database.employees.find(e => e.id === sale.employeeId);
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${sale.id}</td>
            <td>${formatDate(sale.date)}</td>
            <td>${customer ? customer.firstName + ' ' + customer.lastName : 'غير معروف'}</td>
            <td>${car ? car.brand + ' ' + car.model : 'غير معروفة'}</td>
            <td class="text-success">${formatCurrency(sale.totalAmount)}</td>
            <td>${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</td>
        `;
        tableBody.appendChild(row);
    });
    
    // تحديث الملخص
    const totalSales = filteredSales.length;
    const totalAmount = filteredSales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const averageAmount = totalSales > 0 ? totalAmount / totalSales : 0;
    
    document.getElementById('reportTotalSales').textContent = formatCurrency(totalAmount);
    document.getElementById('reportSalesCount').textContent = totalSales;
    document.getElementById('reportAverageSale').textContent = formatCurrency(averageAmount);
}

// ========== البحث العام ==========
function performGlobalSearch(query) {
    if (!query.trim()) return;
    
    const results = [];
    
    // البحث في الموظفين
    database.employees.forEach(emp => {
        const fullName = `${emp.firstName} ${emp.lastName}`.toLowerCase();
        if (fullName.includes(query.toLowerCase()) || 
            emp.position.toLowerCase().includes(query.toLowerCase()) ||
            emp.phone.includes(query)) {
            results.push({
                type: 'employee',
                icon: 'fa-user-tie',
                color: '#3498db',
                title: `${emp.firstName} ${emp.lastName}`,
                subtitle: emp.position,
                id: emp.id
            });
        }
    });
    
    // البحث في العملاء
    database.customers.forEach(cust => {
        const fullName = `${cust.firstName} ${cust.lastName}`.toLowerCase();
        if (fullName.includes(query.toLowerCase()) || 
            cust.phone.includes(query) ||
            cust.email.toLowerCase().includes(query.toLowerCase()) ||
            cust.nationalId.includes(query)) {
            results.push({
                type: 'customer',
                icon: 'fa-user',
                color: '#9b59b6',
                title: `${cust.firstName} ${cust.lastName}`,
                subtitle: cust.city,
                id: cust.id
            });
        }
    });
    
    // البحث في السيارات
    database.cars.forEach(car => {
        const carInfo = `${car.brand} ${car.model} ${car.color}`.toLowerCase();
        if (carInfo.includes(query.toLowerCase()) || 
            car.year.toString().includes(query) ||
            car.status.includes(query)) {
            results.push({
                type: 'car',
                icon: 'fa-car',
                color: '#e74c3c',
                title: `${car.brand} ${car.model}`,
                subtitle: car.status,
                id: car.id
            });
        }
    });
    
    // البحث في المبيعات
    database.sales.forEach(sale => {
        const customer = database.customers.find(c => c.id === sale.customerId);
        if (customer && (`${customer.firstName} ${customer.lastName}`.toLowerCase().includes(query.toLowerCase()) ||
            sale.id.toString().includes(query))) {
            results.push({
                type: 'sale',
                icon: 'fa-shopping-cart',
                color: '#27ae60',
                title: `عملية بيع #${sale.id}`,
                subtitle: `${customer.firstName} ${customer.lastName}`,
                id: sale.id
            });
        }
    });
    
    // عرض النتائج
    showSearchResults(results, query);
}

function showSearchResults(results, query) {
    if (results.length === 0) {
        showNotification('لم يتم العثور على نتائج', 'info');
        return;
    }
    
    const modal = document.getElementById('confirmModal');
    const message = document.getElementById('confirmMessage');
    
    let html = `<h4 style="color: var(--primary-color); margin-bottom: 15px;">نتائج البحث عن "${query}"</h4>`;
    html += `<div class="search-results">`;
    
    results.forEach(result => {
        html += `
            <div class="search-result-item" onclick="viewItem('${result.type}', ${result.id}); closeModal('confirmModal')">
                <div class="search-result-icon" style="background: ${result.color}">
                    <i class="fas ${result.icon}"></i>
                </div>
                <div class="search-result-info">
                    <h5>${result.title}</h5>
                    <p>${result.subtitle}</p>
                </div>
                <div class="search-result-arrow">
                    <i class="fas fa-chevron-left"></i>
                </div>
            </div>
        `;
    });
    
    html += `</div>`;
    message.innerHTML = html;
    modal.classList.add('active');
}

// ========== عرض العناصر ==========
function viewItem(type, id) {
    const item = database[`${type}s`].find(item => item.id === id);
    if (!item) return;
    
    const modal = document.getElementById('confirmModal');
    const message = document.getElementById('confirmMessage');
    
    let html = `<h4 style="color: var(--primary-color); margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
        <i class="fas fa-${getItemIcon(type)}"></i> تفاصيل ${getTypeName(type)}
    </h4>`;
    html += `<div class="item-details">`;
    
    switch(type) {
        case 'employee':
            html += `
                <p><strong>الاسم:</strong> ${item.firstName} ${item.lastName}</p>
                <p><strong>الوظيفة:</strong> ${item.position}</p>
                <p><strong>الهاتف:</strong> ${item.phone}</p>
                <p><strong>تاريخ الميلاد:</strong> ${formatDate(item.birthDate)}</p>
                <p><strong>تاريخ التعيين:</strong> ${formatDate(item.hireDate)}</p>
                <p><strong>الراتب:</strong> ${formatCurrency(item.salary)}</p>
            `;
            break;
            
        case 'customer':
            const employee = database.employees.find(e => e.id === item.employeeId);
            html += `
                <p><strong>الاسم:</strong> ${item.firstName} ${item.lastName}</p>
                <p><strong>الهوية الوطنية:</strong> ${item.nationalId}</p>
                <p><strong>العنوان:</strong> ${item.street}, ${item.city}, ${item.governorate}</p>
                <p><strong>الهاتف:</strong> ${item.phone}</p>
                <p><strong>البريد الإلكتروني:</strong> ${item.email}</p>
                <p><strong>الموظف المسؤول:</strong> ${employee ? employee.firstName + ' ' + employee.lastName : 'غير معروف'}</p>
            `;
            break;
            
        case 'car':
            const carEmployee = database.employees.find(e => e.id === item.employeeId);
            let imageHtml = '';
            if (carImages[item.id]) {
                imageHtml = `<p><strong>الصورة:</strong><br><img src="${carImages[item.id]}" style="max-width: 200px; max-height: 150px; border-radius: 5px; margin-top: 5px; border: 1px solid var(--border-color);"></p>`;
            }
            html += `
                <p><strong>الماركة:</strong> ${item.brand}</p>
                <p><strong>الموديل:</strong> ${item.model}</p>
                <p><strong>السنة:</strong> ${item.year}</p>
                <p><strong>اللون:</strong> ${item.color}</p>
                <p><strong>الحالة:</strong> ${item.status}</p>
                <p><strong>السعر:</strong> ${formatCurrency(item.price)}</p>
                <p><strong>الموظف المسؤول:</strong> ${carEmployee ? carEmployee.firstName + ' ' + carEmployee.lastName : 'غير معروف'}</p>
                ${imageHtml}
            `;
            break;
            
        case 'sale':
            const saleCustomer = database.customers.find(c => c.id === item.customerId);
            const saleEmployee = database.employees.find(e => e.id === item.employeeId);
            const saleCar = database.cars.find(c => c.id === item.carId);
            html += `
                <p><strong>رقم العملية:</strong> ${item.id}</p>
                <p><strong>التاريخ:</strong> ${formatDate(item.date)}</p>
                <p><strong>العميل:</strong> ${saleCustomer ? saleCustomer.firstName + ' ' + saleCustomer.lastName : 'غير معروف'}</p>
                <p><strong>السيارة:</strong> ${saleCar ? saleCar.brand + ' ' + saleCar.model : 'غير معروفة'}</p>
                <p><strong>الموظف:</strong> ${saleEmployee ? saleEmployee.firstName + ' ' + saleEmployee.lastName : 'غير معروف'}</p>
                <p><strong>المبلغ الإجمالي:</strong> ${formatCurrency(item.totalAmount)}</p>
                ${item.notes ? `<p><strong>ملاحظات:</strong> ${item.notes}</p>` : ''}
            `;
            break;
            
        case 'promotion':
            const promotionEmployee = database.employees.find(e => e.id === item.employeeId);
            const promotionCar = database.cars.find(c => c.id === item.carId);
            const today = new Date().toISOString().split('T')[0];
            let status = '';
            if (item.startDate > today) {
                status = 'قادم';
            } else if (item.endDate < today) {
                status = 'منتهي';
            } else {
                status = 'نشط';
            }
            
            html += `
                <p><strong>وصف العرض:</strong> ${item.description}</p>
                <p><strong>نسبة الخصم:</strong> ${item.discount}%</p>
                <p><strong>تاريخ البدء:</strong> ${formatDate(item.startDate)}</p>
                <p><strong>تاريخ الانتهاء:</strong> ${formatDate(item.endDate)}</p>
                <p><strong>الحالة:</strong> ${status}</p>
                <p><strong>السيارة:</strong> ${promotionCar ? promotionCar.brand + ' ' + promotionCar.model : 'غير معروفة'}</p>
                <p><strong>الموظف المسؤول:</strong> ${promotionEmployee ? promotionEmployee.firstName + ' ' + promotionEmployee.lastName : 'غير معروف'}</p>
            `;
            break;
    }
    
    html += `</div>`;
    message.innerHTML = html;
    modal.classList.add('active');
}

function getItemIcon(type) {
    const icons = {
        'employee': 'user-tie',
        'customer': 'user',
        'car': 'car',
        'sale': 'shopping-cart',
        'payment': 'credit-card',
        'promotion': 'tag'
    };
    return icons[type] || 'info-circle';
}

// ========== الحذف ==========
function showDeleteConfirm(type, id, name) {
    currentEditId = id;
    currentEditType = type;
    
    const modal = document.getElementById('confirmModal');
    const message = document.getElementById('confirmMessage');
    
    message.innerHTML = `
        <div class="confirm-message">
            <i class="fas fa-exclamation-triangle" style="color: #e74c3c; font-size: 3rem; margin-bottom: 15px;"></i>
            <h4 style="color: var(--danger-color);">تأكيد الحذف</h4>
            <p>هل أنت متأكد من حذف ${getTypeName(type)}: <strong>${name}</strong>؟</p>
            <p style="color: var(--danger-color); font-size: 0.9rem;">هذا الإجراء لا يمكن التراجع عنه!</p>
        </div>
    `;
    modal.classList.add('active');
}

function confirmDelete() {
    if (!currentEditId || !currentEditType) return;
    
    const collection = database[`${currentEditType}s`];
    const index = collection.findIndex(item => item.id === currentEditId);
    
    if (index !== -1) {
        collection.splice(index, 1);
        showNotification(`تم حذف ${getTypeName(currentEditType)} بنجاح`, 'success');
        
        // حذف الصورة إذا كانت موجودة
        if (currentEditType === 'car' && carImages[currentEditId]) {
            delete carImages[currentEditId];
            saveCarImages();
        }
        
        // تحديث العرض الحالي
        switch(currentEditType) {
            case 'employee': loadEmployees(); break;
            case 'customer': loadCustomers(); break;
            case 'car': loadCars(); break;
            case 'sale': loadSales(); break;
            case 'payment': loadPayments(); break;
            case 'promotion': loadPromotions(); break;
        }
        
        loadDashboard();
        populateDropdowns();
    }
    
    closeModal('confirmModal');
    currentEditId = null;
    currentEditType = null;
}

// ========== الإشعارات ==========
function toggleNotifications() {
    const container = document.getElementById('notificationContainer');
    container.classList.toggle('active');
    
    if (container.classList.contains('active')) {
        loadNotifications();
    }
}

function loadNotifications() {
    const list = document.getElementById('notificationList');
    list.innerHTML = '';
    
    notifications.forEach(notification => {
        const item = document.createElement('div');
        item.className = `notification-item ${notification.read ? '' : 'unread'}`;
        item.onclick = () => markNotificationAsRead(notification.id);
        
        item.innerHTML = `
            <div class="notification-icon" style="background: ${notification.iconColor}">
                <i class="fas ${notification.icon}"></i>
            </div>
            <div class="notification-info">
                <h5>${notification.title}</h5>
                <p>${notification.message}</p>
                <div class="notification-time">${notification.time}</div>
            </div>
        `;
        list.appendChild(item);
    });
}

function markNotificationAsRead(id) {
    const notification = notifications.find(n => n.id === id);
    if (notification && !notification.read) {
        notification.read = true;
        updateNotificationBadge();
        loadNotifications();
    }
}

function markAllNotificationsAsRead() {
    notifications.forEach(n => n.read = true);
    updateNotificationBadge();
    loadNotifications();
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    const badge = document.querySelector('.notifications .badge');
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';
}

// ========== أدوات مساعدة ==========
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
    
    if (modalId.includes('Modal') && !modalId.includes('confirm')) {
        // إعادة تعيين النموذج
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
        
        // إعادة تعيين معاينة الصورة
        if (modalId === 'carModal') {
            document.getElementById('imagePreview').style.display = 'none';
            document.getElementById('previewImage').src = '';
        }
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
    });
}

function showNotification(message, type = 'info') {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification-alert notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: ${type === 'success' ? '#d4edda' : 
                     type === 'error' ? '#f8d7da' : 
                     type === 'warning' ? '#fff3cd' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : 
                type === 'error' ? '#721c24' : 
                type === 'warning' ? '#856404' : '#0c5460'};
        padding: 15px 20px;
        border-radius: 8px;
        border: 1px solid ${type === 'success' ? '#c3e6cb' : 
                           type === 'error' ? '#f5c6cb' : 
                           type === 'warning' ? '#ffeaa7' : '#bee5eb'};
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 300px;
        max-width: 400px;
        animation: slideInUp 0.3s ease;
    `;
    
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 
                         type === 'error' ? 'fa-exclamation-circle' : 
                         type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'}"
           style="font-size: 1.2rem;"></i>
        <span style="flex: 1;">${message}</span>
        <button class="notification-close" style="background: none; border: none; color: inherit; cursor: pointer; font-size: 1.2rem;">
            &times;
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // زر الإغلاق
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOutDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // إزالة تلقائية بعد 5 ثوانٍ
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutDown 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('ar-EG', {
        style: 'currency',
        currency: 'EGP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function formatDate(dateString) {
    if (!dateString) return 'غير محدد';
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getTypeName(type) {
    const names = {
        'employee': 'الموظف',
        'customer': 'العميل',
        'car': 'السيارة',
        'sale': 'عملية البيع',
        'payment': 'الدفعة',
        'promotion': 'العرض'
    };
    return names[type] || 'العنصر';
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ========== وظائف رفع الصور ==========
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('imagePreview');
        const previewImage = document.getElementById('previewImage');
        
        previewImage.src = e.target.result;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function saveCarImage(carId, imageFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
        carImages[carId] = e.target.result;
        saveCarImages();
    };
    reader.readAsDataURL(imageFile);
}

function saveCarImages() {
    localStorage.setItem('carImages', JSON.stringify(carImages));
}

function loadCarImages() {
    const savedImages = localStorage.getItem('carImages');
    if (savedImages) {
        carImages = JSON.parse(savedImages);
    }
}

// ========== وظائف التصدير ==========
function exportToPDF() {
    showLoading();
    
    setTimeout(() => {
        const reportElement = document.querySelector('.report-card.full-width');
        
        html2canvas(reportElement).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
            const imgWidth = 190;
            const imgHeight = canvas.height * imgWidth / canvas.width;
            
            pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
            pdf.save('تقرير_المبيعات.pdf');
            
            hideLoading();
            showNotification('تم تصدير التقرير إلى PDF بنجاح', 'success');
        }).catch(error => {
            hideLoading();
            showNotification('حدث خطأ أثناء تصدير PDF', 'error');
            console.error('PDF export error:', error);
        });
    }, 1000);
}

function exportToExcel() {
    showLoading();
    
    setTimeout(() => {
        const table = document.getElementById('salesReportTable');
        let csv = [];
        
        // الحصول على العناوين
        const headers = [];
        table.querySelectorAll('thead th').forEach(th => {
            headers.push(th.textContent);
        });
        csv.push(headers.join(','));
        
        // الحصول على البيانات
        table.querySelectorAll('tbody tr').forEach(row => {
            const rowData = [];
            row.querySelectorAll('td').forEach(td => {
                rowData.push(td.textContent.replace(/,/g, ''));
            });
            csv.push(rowData.join(','));
        });
        
        // تحميل الملف
        const csvContent = csv.join('\n');
        const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', 'تقرير_المبيعات.csv');
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        hideLoading();
        showNotification('تم تصدير التقرير إلى Excel بنجاح', 'success');
    }, 1000);
}

function downloadReport() {
    showLoading();
    
    setTimeout(() => {
        const reportData = {
            title: 'تقرير المبيعات',
            date: new Date().toLocaleDateString('ar-EG'),
            summary: {
                totalSales: document.getElementById('reportTotalSales').textContent,
                salesCount: document.getElementById('reportSalesCount').textContent,
                averageSale: document.getElementById('reportAverageSale').textContent
            },
            sales: []
        };
        
        // جمع بيانات المبيعات
        document.querySelectorAll('#salesReportBody tr').forEach(row => {
            const cells = row.querySelectorAll('td');
            reportData.sales.push({
                id: cells[0].textContent,
                date: cells[1].textContent,
                customer: cells[2].textContent,
                car: cells[3].textContent,
                amount: cells[4].textContent,
                employee: cells[5].textContent
            });
        });
        
        // تحويل إلى JSON وتحميله
        const jsonData = JSON.stringify(reportData, null, 2);
        const blob = new Blob([jsonData], { type: 'application/json' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', 'تقرير_المبيعات.json');
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        hideLoading();
        showNotification('تم تحميل التقرير بنجاح', 'success');
    }, 1000);
}

function showLoading() {
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}