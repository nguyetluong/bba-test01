Javascript nâng cao
# object: Kiểu đối tượng
## Định nghĩa: object là kiểu đối tượng, tổ chức dữ liệu theo thực thể thông qua 1 biến duy nhất, trong đó biến chứa các thông tin nhỏ hơn. 
## Mục đích: Dùng để lưu trữ 1 tập hợp các cặp key-value
    -ví dụ: 

    khi chưa dùng object thì sẽ khai báo student như sau:
        let student1Name = "nguy"
        let student1Address = "HN"
   Các biến rời rạc khó quản lý khi có nhiều sinh viên.

            const student1 = {  
                "name": "nguy",
                "address": "HN"
            };

            const student2= {
                "name": "ABC",
                "address": "HCM"
            }
## Cách khai báo object: phổ biến nhất Object Literal - ngắn gọn và dễ

    - cú pháp: 
            const<ten_object> = {
                [key] : [value]
            };

        trong đó: key: luôn có kiểu string
                Value: có kiểu như string, number, boolean, object khác
    - Nếu key chỉ có 1 từ và không có dấu cách hay kí tự đặc biệt thì ko cần nháy bên ngoài. Còn lại thì key bắt buộc cần dấu nháy "", ''...
        ví dụ: 
        const student1 = {  
                name: "nguy",
                "dia chi": "HN" //chứa kí tự db nên cần để key trong nháy kép.
            };
## Cách lấy, thêm, sửa, xóa object
    Lấy - truy xuất dữ liệu trong object
        > Cách 1: Dot notation (dấu chấm) - phổ biến
            let sinhVien = {hoTen: "Nguy", tuoi: 25};
        // Lấy ra họ tên sinh viên
            console.log(sinhVien.hoTen); //"Nguy"
        // Lấy ra tuổi sinh viên
            console.log(sinhVien.tuoi); 22

        > Cách 2: Bracket notation (Dấu ngoặc vuông)
            console.log(sinhVien["hoTen"]); // "Nguy"

        Bắt buộc dùng Bracket notation khi: 
        1. Key có dấu cách hoặc kí tự đặc biệt
        let obj = {"ho Ten" : "Nguyet"};
        console.log(obj["ho Ten:]); // "Nguyet"
        console.log (obj.ho Ten); // x Lỗi cú pháp
        2. Key là biến        

        let keyName = "hoTen:;
        console.log(sinhVien[keyName]); // "nguyet"
        console.log(sinhvien.keyName); // lỗi undefine
    >Gán gía trị cho object

    let sinhVien = {hoTen: "Lan", tuoi: 22}
    //Sửa giá trị 
    sinhVien.tuoi = 23;
    Console.log(sinhVien.tuoi); //23

    //Thêm key mới (key chưa tồn tại-> tự tạo mới)
    sinhVien.email= "lan@gmail.com";
    console.log(sinhVien); // {hoTen: "Lan", tuoi: 22, email: "lan@gmail.com}

    **Lưu ý: Gán vào key chưa tồn tại = tạo mới, gán vào key đã tồn tại = cập nhật**

    >Thêm, sửa, xóa thuộc tính
        >Thêm
        let product = {ten: "áo thun"};
        product.gia = 15000; // thêm bằng dot
        product["mausac"] = "Đen"; // thêm bằng bracket

        >Sửa
        product.gia = 20000; cập nhật giá

        >Xóa
        delete product.mauSac;
        console.log(product); // {ten: "áo thun", gia: 20000};
    **Lưu ý: delete chỉ xóa thuộc tính khỏi object. Nó không xóa biến**

    
## Hiểu về object lồng nhau (Nested object) 
Giá trị (value) của 1 key có thể là bất kì kiểu dữ liệu nào, thậm chí là 1 object khác

    let sinhVien= {
        hoTen: "nguyetluong",
        tuoi: 20,
        diaChi: {
            city: "Ha Noi",
            street: "Lang Ha",
            Lane: 12
        }
    };

// Truy xuất object lồng nhau
    console.log(sinhVien.diaChi.city);  // "Ha Noi"
    console.log(sinhVien["diaChi"]["lane"]); //12

# Array: mảng
Mục tiêu: 
- Hiểu được khái niệm, mục đích dùng Array
- Hiểu cách khai báo Array
- Hiểu cách truy xuất dữ liệu trong Array
- Hiểu cách kết hợp Array với vòng lặp

## Khái niệm
Array là kiểu dưc liệu dùng để lưu trữ **1 danh sách có thứ tự** các giá trị.
Vấn đề nếu không có Array: 
    let mon1 ="Toán";
    let mon2 = "Lý";
    let mon3= "Hóa";
    --> các biến rời rạc, có 50 môn thì ko thể viết hết 50 biến được

    Giải pháp dùng Array
    let mon= ["Toán", "lý", "hóa"];

    --> 1 biến duy nhất chưa toàn bộ danh sách, dễ quản lý, dễ duyệt qua
## Cách khai báo mảng
### cách 1: Array literal (phổ biến nhât)

let traiCay = ["táo", "cam", "dứa", "lê"];
let diemSo = [2,3,4,5,5,6,6];
let hocSinh = []; //mảng rỗng

### cách 2: Dùng new Array ()
 let traiCay = new Array ("táo", "cam", "dứa", "lê"); 

 **Mảng có thể có nhiều kiểu dữ liệu khác nhau, nhưng tốt nhất là mảng nên có cùng kiểu dữ liệu để dễ xử lý**

## Truy xuất dữ liệu trong mảng
### Lấy phần tử theo index
Index bắt đầu từ 0, ko phải 1
    const arr1 = [2,5,10,25,266,2543];
    // Lấy ra phần tử có index 2,4 (index của mảng bắt đầu là 0)
    console.log(arr1[2]); //10
    console.log(arr1[4]); //266
    console.log(arr1[6]); //undefine

        // Lấy ra phần tử cuối cùng của mảng
    let cuoi = arr1[arr1.length -1] ; 266

### Lấy ra độ dài của mảng 
    console.log(arr1.length); //6
### Gán lại phần tử của mảng theo index - update giá trị

arr1[1] = 3;
console.log(arr1); // [2,3,10,25,266,2543]

## Thêm, xóa phần tử 
### Thêm vào cuối .push()
    let arr1 = [2,4,6];
    arr1.push(15);
    console.log(arr1); // [2,4,6,15]

### Xóa phần tử cuối .pop()
    let phanTuBiXoa = arr1.pop();
    console.log(phanTuBiXoa); //15
    console.log(arr1); // [2,4,6]

### Thêm vào đầu: .unshift() 
### Xóa phần tử đầu .shift()

## Kết hợp Array với vòng lặp
 **Đây là sức mạnh thực sự của array, xử lý hàng loạt dữ liệu**

 ### Dùng for truyền thống 
    let diemSo = [8, 6, 9, 7, 10];
    for (let i= 0; i< diemSo.length; i++>) {
        console.log("Hoc Sinh" + (i+1) + ":" + diemSo[i] + "diem");
    }
// Hoc Sinh 1 : 8 diem
// Hoc Sinh 2 : 6 diem
// Hoc Sinh 3 : 9 diem
// Hoc Sinh 4 : 7 diem
// Hoc Sinh 5 : 10 diem

**Lưu ý, i< diemSo.length chứ không phải i<= diemSo.length vì index mảng bắt đầu từ 0**

# Function
    1. Function là gì, tại sao cần Function?
        Function(hàm) là 1 khối lệnh được đặt tên, có thể gọi lại nhiều lần mà không cần viết lại code
        Cú pháp cơ bản: 
        function tenHam() {
            // Các dòng lệnh
        }
            function- từ khóa bắt buộc
            tenHam- Tên do bạn đặt
            {} - Thân hàm, chứa code thực thi

# Utils function
## Array utils
### hàm map
    **Tạo mảng mới bằng cách áp dụng một hàm lên từng phần tử của mảng gốc. Trả về mảng mới có cùng độ dài. ko thay đổi mảng gốc.**
    const numbers = [1,2,3,4,5];
    const doubled = numbers.map(num => num *2);

    console.log(doubled); // [2,4,6,8,10]
    console.log(numbers);// [1,2,3,4,5]

ví dụ 2: 
    const students = [An, Bình,Phong];
    const studentsList = students.map ((name, index) => ({
        id: index + 1,
        name: name,
        code: SV00${index+1}
    }));
    console.log(studentsList);

### hàm filter
**Tạo mảng mới chỉ chứa các phần tử thỏa mãn điều kiện trong hàm callback. Trả về mảng đã được lọc**
    const numbers = [1,2,3,4,5,6,7,8,9,10];
    const evenNumbers = numbers.filter(num => num %2 ===0);

    console.log(evenNumbers); // [2,4,6,8,10]

// Ví dụ kết hợp nhiều điều kiện

### hàm find
**Tìm và trả về phần tử đầu tiên trong mảng thỏa mãn điều kiện. Trả về undefine nếu không tìm thấy**
    const numbers [1,5,3,8,2,10,7];
// Tìm số chẵn đầu tiên
    const firstEven = numbers.find(num => num %2 ===0);
    console.log(firstEven); //8

// Tìm số lớn hơn 6 đầu tiên
    const greaterThan6 = number.find(num => num >6);
    console.log(greaterThan6); //8

// Không tìm thấy 
    const negative = number.find(num => num <0);
    console.log(negative); // undefine

### reduce
Duyệt qua mảng và *tích lũy** các phần tử thành một giá trị duy nhất (số, chuôc, object...) dựa trên **hàm callback**
     const numbers [1,2,3,4,5]
// Cách hoạt động từng bước
     const sum = numbers.reduce((accumulator,current) => {
        console.log(`accumulator: ${accumulator}, current: ${current}`);
        return accumulator + current;
     },0);
    // accumulator: 0, current: 1 -> return 1
    // accumulator: 1, current: 2 -> return 3
    // accumulator: 3, current: 3 -> return 6
    // accumulator: 6, current: 4 -> return 10
    // accumulator: 10, current: 5 -> return 15
     console.log(sum); //15

### hàm some
Kiểm tra xem có ít nhất một phần tử trong mảng thỏa mãn điều kiện hay không. Trả về true/false

### hàm every
Kiểm tra xem tất cả phần tử trong mảng có thỏa mãn điều kiện hay không. Trả về true/false

### hàm sort
Sắp xếp tất cả các phần tử trong mảng theo thứ tự (mặc định là alphabet/tăng dần). Thay đổi mảng gốc

// sort chuỗi
    const fruits = ['banana', 'apple', 'orange', 'grape'];
    fruit.sort();
    console.log(fruits); // ['apple', 'banana', 'orange', 'grape']
// sort số
