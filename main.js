
// مصفوفة تخزين بيانات الطلاب
const students = [];

// الحصول على عناصر الصفحة
const studentForm = document.getElementById("studentForm");

const studentsTable = document.getElementById("studentsTable");

const strugglingTable = document.getElementById("strugglingTable");

const message = document.getElementById("message");


// عند إضافة طالب جديد
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // قراءة البيانات
    const id = Number(document.getElementById("studentId").value);

    const average = Number(document.getElementById("average").value);

    // التحقق من صحة البيانات
    if (id <= 0 || average < 0 || average > 100) {

        message.style.color = "red";
        message.textContent = "من فضلك أدخل بيانات صحيحة.";

        return;
    }

    // منع تكرار رقم الطالب
    const exists = students.some(s => s.id === id);

    if (exists) {

        message.style.color = "red";
        message.textContent = "رقم الطالب موجود بالفعل.";

        return;
    }

    // إضافة الطالب إلى المصفوفة
    students.push({
        id: id,
        average: average
    });

    message.style.color = "green";
    message.textContent = "تمت إضافة الطالب بنجاح.";

    // تحديث الجداول
    displayStudents();
    analyzeStudents();

    // تفريغ الحقول
    studentForm.reset();

});


// عرض جميع الطلاب في الجدول
function displayStudents() {

    studentsTable.innerHTML = "";

    students.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.average}</td>
        `;

        studentsTable.appendChild(row);

    });

}


// تحليل الطلاب المتعثرين
function analyzeStudents() {

    // 1. استخدام filter لاستخراج المتعثرين
    const strugglingStudents = students.filter(function(s) {

        return s.average >= 40 && s.average <= 49;

    });


    // 2. استخدام map لإضافة 5 درجات رأفة
    // مع عدم تجاوز المتوسط النهائي 50
    const upgradedStudents = strugglingStudents.map(function(s) {

        return {
            id: s.id,
            oldAverage: s.average,
            newAverage: Math.min(s.average + 5, 50)
        };

    });


    // 3. استخدام reduce لجمع الدرجات الجديدة
    const totalGrades = upgradedStudents.reduce(function(sum, s) {

        return sum + s.newAverage;

    }, 0);


    // 4. درع الحماية عند حساب المتوسط
    let finalAverage = 0;

    if (upgradedStudents.length > 0) {

        finalAverage = totalGrades / upgradedStudents.length;

    }


    // عرض الطلاب المتعثرين
    strugglingTable.innerHTML = "";

    upgradedStudents.forEach(function(s) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${s.id}</td>
            <td>${s.oldAverage}</td>
            <td>${s.newAverage}</td>
        `;

        strugglingTable.appendChild(row);

    });


    // عرض ملخص النتائج
    document.getElementById("studentCount").textContent =
        upgradedStudents.length;

    document.getElementById("totalGrades").textContent =
        totalGrades;

    document.getElementById("finalAverage").textContent =
        finalAverage.toFixed(2);

}
