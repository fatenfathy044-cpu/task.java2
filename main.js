// طلب القيم من المستخدم
var s1 = Number(prompt("ادخل الانتاجيه (0 - 100):"));
var s2 = Number(prompt("ادخل الالتزام (0 - 100):"));
var s3 = Number(prompt("ادخل روح التعاون (0 - 100):"));

// حسابات
var sum = s1 + s2 + s3;
var avg = sum / 3;

// التقييم
var rating;

if (avg >= 90) {
    rating = "ممتاز جدًا 💎";
} else if (avg >= 75) {
    rating = "جيد جدًا 👍";
} else if (avg >= 60) {
    rating = "مقبول 🙂";
} else if (avg >= 50) {
    rating = "ضعيف ⚠";
} else {
    rating = "راسب ❌";
}  if(s1<50 || s2<50  || s3<50){rating = "راسب (راسب في احد الجوانب ) ❌  "}




console.log(s1);
console.log(s2);
console.log(s3);
console.log(sum);
console.log(avg);


document.write(`
    <div class="box" >
    <h1> تقييم الموظفين :- </h1>
    <hr>
    <h2>First Grade: ${s1}</h2>
    <h2>Second Grade: ${s2}</h2>
    <h2>Third Grade: ${s3}</h2>
    <h2>Average: ${avg}</h2>
    <hr>
    <h2>Total: ${sum}</h2>
    <hr>
    <h1>Evaluation: ${rating}</h1>

    </div>
    `)
    
