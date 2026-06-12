//  const numbers = [1,2,3,4,5];
//     const doubled = numbers.map(num => num *2);

//     console.log(doubled); // [2,4,6,8,10]
//     console.log(numbers);// [1,2,3,4,5]

//     const students = ['An', 'Bình', 'Phong'];
//     const studentsList = students.map ((name, index) => ({
//         id: index + 1,
//         name: name,
//         code: `SV00${index + 1}`
//     }));
//     console.log(studentsList);

    // const numbers = [1,2,3,4,5,6,7,8,9,10];
    // const evenNumbers = numbers.filter(num => num %2 ===0);

    // console.log(evenNumbers); [2,4,6,8,10]


//         const numbers = [1,5,3,8,2,10,7];
// // Tìm số chẵn đầu tiên
//     const firstEven = numbers.find(num => num %2 ===0);
//     console.log(firstEven); //8

// // Tìm số lớn hơn 6 đầu tiên
//     const greaterThan6 = numbers.find(num => num >6);
//     console.log(greaterThan6); //8

// // Không tìm thấy 
//     const negative = numbers.find(num => num <0);
//     console.log(negative); // undefine


         const numbers = [1,2,3,4,5];
// Cách hoạt động từng bước
     const sum = numbers.reduce((accumulator,current) => {
        console.log(`accumulator: ${accumulator}, current: ${current}`);
        return accumulator + current;
     },0);
     console.log(sum); //15