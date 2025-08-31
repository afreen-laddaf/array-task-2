// =====================
var cl = console.log;
// EASY TASKS (30)
// =====================
// 1. Print each element of [1,2,3]. → Output: 1 2 3
let arr1 = [1,2,3];
arr1.forEach(el => cl(el));
   
// 2. Count elements in [10,20,30,40]. → Output: 4
    let arr2 = [10,20,30,40];
    cl(arr2.length);
    
// 3. Sum elements of [5,5,5]. → Output: 15
    let arr3 = [5,5,5];
    let sum3 = arr3.reduce((acc,cv)=>{
        return (acc + cv)
    })
    cl(sum3)

// 4. Create string from ['a','b','c']. → Output: "abc"
     let arr4 = ['a','b','c'];
     cl(arr4.join(""));
// 5. Print indexes of [7,8,9]. → Output: 0 1 2
    // let arr5 = [7,8,9];
    // arr5.forEach((val,ind) => cl(ind))
   
// 6. Print index-value pairs for [10,20]. → Output: 0:10, 1:20
//     let arr6 = [10,20];
// arr6.forEach((val,idx) => console.log(${idx}:${val}));
     

// 7. Count even numbers in [2,3,4,5]. → Output: 2
    let arr7 = [2,3,4,5];
    let evens = arr7.filter(n => n%2 === 0).length;
    cl(evens)
// 8. Count odd numbers in [11,12,13]. → Output: 2
  let arr8 =[11,12,13];
  let odd = arr8.filter(n => n%2 !== 0).length;
  cl(odd)
// 9. Get max from [1,4,2]. → Output: 4
   let arr9 = [1,4,2];
   cl(Math.max(...arr9));
// 10. Get min from [9,1,6]. → Output: 1
  let arr10 = [9,1,6];
  cl(Math.min(...arr10));
// 11. Multiply all in [2,2,2]. → Output: 8
   let arr11 = [2,2,2];
   let  num = arr11.reduce((acc, cv) => ( acc * cv));
   cl(num)

// 12. Sum of first 3 elements [2,4,6,8]. → Output: 12
   let arr12 = [2,4,6,8];
   let sum12 = arr12.slice(0,3).reduce((a,b)=> a + b);
   cl(sum12)
   
// 13. Print last element [1,2,3,4]. → Output: 4
     let arr13 = [1,2,3,4];
     cl(arr13.at(-1));
// 14. Count numbers > 5 in [3,7,9,1]. → Output: 2
    let arr14 = [3,7,9,1];
    let count14 = arr14.filter(n => n>5).length;
    cl(count14)
// 15. Print reversed elements [1,2,3]. → Output: 3 2 1
    let arr15 = [1,2,3];
   cl(arr15.reverse())

// 16. Count zeros in [0,1,0,2]. → Output: 2
    let arr16 = [0,1,0,2];
   let zeros = arr16.filter(n => n === 0).length;
    cl(zeros)
  
// 17. Find average [10,20,30]. → Output: 20
     let arr17 =[10,20,30];
     let avg = arr17.reduce((a,b) => a + b,0)/arr17.length;
     cl(avg)
// 18. Concatenate integers [1,2,3]. → Output: "123"
    let  arr18 = [1,2,3];
    cl(arr18.join(""));
// 19. Print only negative nums [-1,2,-3]. → Output: -1 -3
      let arr19 = [-1,2,-3];
      let neg = arr19.filter(n => n<0).forEach(el => cl(el))
// 20. Print only positive nums [-1,2,-3,4]. → Output: 2 4
   let arr20 = [-1,2,-3,4];
   let pos = arr20.filter(n => n>0).forEach(el => cl(el));
// 21. Print length of [100,200]. → Output: 2
     let arr21 = [100,200];
     cl(arr21.length);

// 22. Print boolean values [true,false,true]. → Output: true false true
    let arr22 = [true,false,true];
    arr22.forEach(el => cl(el));
// 23. Count strings in [1,"hi",2,"yo"]. → Output: 2
    let arr23 = [1,"hi",2,"yo"];
    let strings = arr23.filter(el => typeof el === "string").length;
    cl(strings)
// 24. Count numbers in ["a",2,"b",3]. → Output: 2
    let arr24 = ["a",2,"b",3];
    let numbers = arr24.filter(el => typeof el  === "number").length;
    cl(numbers)
// 25. Convert [true,false] to 1 0. → Output: 1 0
    let arr25 = [true,false];
    let nums25 = arr25.map(el => el ? 1 : 0);
    cl(nums25.join(" "));
// 26. Count letters in ['x','y','z']. → Output: 3
    let arr26 = ['x','y','z'];
    cl(arr26.length);
// 27. Find difference between max-min [8,3,6]. → Output: 5
    let arr27 = [8,3,6];
    let diff = Math.max(...arr27) - Math.min(...arr27);
    cl(diff);
// 28. Print sum of even indexes [10,20,30,40]. → Output: 40
    let arr28 =[10,20,30,40];
    let sum28 = arr28.filter((val, idx) => idx % 2 === 0).reduce((a,b) => a + b, 0);
    cl(sum28) 
// 29. Print sum of odd indexes [10,20,30,40]. → Output: 60
   let arr29 = [10,20,30,40];
   let odd29 = arr29.filter((val, idx) => idx % 2 !==0).reduce((a,b) => a + b, 0);
   cl(odd29)
// 30. Print middle element [5,10,15]. → Output: 10
    let arr30 = [5,10,15];
    let mid = arr30[Math.floor(arr30.length/2)]
    cl(mid)

    

// =====================
// MEDIUM TASKS (30)
// =====================
// 31. Filter even numbers [1,2,3,4,5]. → Output: [2,4]
     let arr31 = [1,2,3,4,5];
     let even31 = arr31.filter(n => n%2 === 0);
     cl(even31)
// 32. Filter odd numbers [6,7,8,9]. → Output: [7,9]
     let arr32 = [6,7,8,9];
     let odd32 = arr32.filter( n => n%2 !== 0);
     cl(odd32)
// 33. Count duplicates in [1,2,2,3]. → Output: Duplicate: 2
    let arr33 = [1,2,2,3];
    let dup33 = arr33.filter((val,idx) => arr33.indexOf(val)!==idx);
    cl("Duplicate:",dup33[0]);
// 34. Remove duplicates [1,1,2,3,3]. → Output: [1,2,3]
    let arr34 = [1,1,2,3,3];
    let rdup34 = [...new Set(arr34)];
    cl("remove duplicate:",rdup34)
// 35. Reverse [10,20,30,40]. → Output: [40,30,20,10]
    let arr35 = [10,20,30,40];
    cl(arr35.reverse())
// 36. Square each [2,3,4]. → Output: [4,9,16]
   let arr36 = [4,9,16];
   let squa36 = arr36.map(el => el*el)
   cl(squa36)
// 37. Double each [1,2,3]. → Output: [2,4,6]
   let arr37 = [1,2,3];
   let squa37 = arr36.map(el => el*2)
   cl(squa37)
// 38. Get only numbers [1,"hi",3,"ok"]. → Output: [1,3]
   let arr38 = [1,"hi",3,"ok"];
   let nums38 = arr38.filter(el => typeof el === "number");
   cl(nums38)
// 39. Get only strings [7,"hi","bye"]. → Output: ["hi","bye"]
    let arr39 = [7,"hi","bye"];
    let str39 = arr39.filter(el => typeof el === "string");
    cl(str39)
// 40. Find longest string ["a","abcd","bc"]. → Output: "abcd"
    let arr40 = ["a","abcd","bc"];
    let longest40 = arr40.reduce((a,b) => a.length>b.length?a:b)
    cl(longest40)
// 41. Count vowels in ["a","e","i","o"]. → Output: 4
   let arr41 = ["a","e","i","o"];
   let vowels41 = arr41.filter(ch => "aeiou".includes(ch)).length;
   cl(vowels41)
// 42. Print index of max [3,9,7]. → Output: 1
    let arr42 = [3,9,7];
    let idx42 = arr42.indexOf(Math.max(...arr42));
    cl(idx42)
// 43. Print index of min [8,5,6]. → Output: 1
  let arr43 = [8,5,6];
  let idx43 = arr43.indexOf(Math.min(...arr43))
  cl(idx43)
// 44. Pair index + value [1,2]. → Output: 0-1, 1-2
//    let arr44 = [1,2];
//    arr44.forEach((val,idx) => (${idx} - ${val}))
// 45. Sum nested array [[1,2],[3,4]]. → Output: 10
      let arr45 = [[1,2],[3,4]];
      let sum45 = arr45.flat().reduce((a,b) => a + b,0);
      cl(sum45)
     
// 46. Flatten [[1,2],[3,4]]. → Output: [1,2,3,4]
      let arr46 = [[1,2],[3,4]];
      cl(arr46.flat());
// 47. Count primes [2,3,4,5]. → Output: 3
    //   let arr47 = [2,3,4,5]; 
    //   let isprime = n =>{
    //     if(n<2){
    //         return false;
    //     }
    //     for(let i = 2; i <= Math.sqrt(n); i++){
    //         if(n%i === 0){
    //             return true
    //         }
    //     }
    //   };
    //   let primes47 = arr47.filter(isprime).length;
    //   cl(primes47)
// 48. Check palindrome [1,2,1]. → Output: true
    //  let arr48 = [1,2,1];
    //  let isPal48 = arr48.join("") === arr48.slice().reverse().join("");
    //  cl(isPal48)

// 49. Check palindrome [1,2,3]. → Output: false
//      let arr49 = [1,2,3];
//     let isPal49 = arr49.join("") === arr49.slice().reverse().join("");
// console.log(isPal49);
 
// 50. Print unique chars ['a','b','a','c']. → Output: a b c
   let arr50 = ['a','b','a','c'];
    let unique50 = [...new Set(arr50)];
    cl(unique50.join(" "));
   
// 51. Find difference of sums [1,2,3,4] evens-odds. → Output: 2
      let arr51 = [1,2,3,4];
      let evenSum = arr51
      .filter(n => n % 2 === 0)
      .reduce((a,b) => a + b, 0);
      let oddSum = arr51
      .filter(n => n%2 !== 0)
      .reduce((a,b) => a + b, 0);
      cl(evenSum - oddSum)
// 52. Find all divisible by 3 [3,6,7,8,9]. → Output: [3,6,9]
       let arr52 = [3,6,7,8,9];
       let div52 = arr52.filter(n => n % 3 === 0);
       cl(div52)
// 53. Count truthy items [0,"hi",false,1]. → Output: 2
      let arr53 = [0,"hi",false,1];
      let truthy = arr53.filter(Boolean).length;
      cl(truthy)
// 54. Count falsy items [0,"",null,false]. → Output: 4
       let arr54 = [0,"",null,false];
       let falsy = arr54.filter(x => !x).length;
       cl(falsy)
// 55. Generate frequency map [a,a,b]. → Output: {a:2,b:1}
    //   let arr55 = [a,a,b];
    //   let freq = arr55.reduce((acc, cv) => {
    //     acc[cv] = (acc[cv] || 0) + 1;
    //     return acc;
    //   }, {});
    //   cl(freq)
// 56. Print chars of ["hi","ok"]. → Output: h i o k
       let arr56 = ["hi","ok"];
       let chars = arr56.join("").split("");
       cl(chars.join(" "));
// 57. Count digits in [12,345,6]. → Output: Total digits=6
      let arr57 = [12,345,6];
      let digit = arr57.join("").length;
      cl("Total digits= "+digit)
// 58. Index of target 4 in [1,2,4,5]. → Output: 2
      let arr58 = [1,2,4,5];
      cl(arr58.indexOf(4));
// 59. Total string lengths ["hi","ok"]. → Output: 4
      let arr59 = ["hi","ok"];
      let str = arr59.join("").length;
      cl(str)
// 60. Count uppercase ["Hi","OK","hey"]. → Output: 2
      let arr60 = ["Hi","OK","hey"];
      let upper = arr60.filter(str => str === str.toUpperCase()).length;
      cl(upper)

// =====================
// ADVANCED TASKS (30)
// =====================
// 61. Rotate array [1,2,3,4] right by 1. → Output: [4,1,2,3]
       let arr61 = [1,2,3,4];
        arr61.unshift(arr61.pop());
       cl(arr61)
// 62. Rotate left by 2 [1,2,3,4]. → Output: [3,4,1,2]
        let arr62 = [1,2,3,4];
        arr62.push(...arr62.splice(0,2));
        cl(arr62)
// 63. Find second largest [5,9,3,8]. → Output: 8
//        let arr63 = [5,9,3,8];
// let sorted63 = [...new Set(arr63)].sort((a,b)=>b-a);
// console.log(sorted63[1]);

// 64. Find second smallest [4,1,7,3]. → Output: 3
//        let arr64 = [4,1,7,3];
// let sorted64 = [...new Set(arr64)].sort((a,b)=>a-b);
// console.log(sorted64[1]);

// 65. Sort ascending [3,1,2]. → Output: [1,2,3]
     let arr65 = [3,1,2];
    let sorting = arr65.sort((a,b) => a - b);
    cl(sorting)

// 66. Sort descending [4,9,2]. → Output: [9,4,2]
      let arr66 = [4,9,2];
      let sort = arr66.sort((a,b) => b - a);
      cl(sort)
// 67. Group by parity [1,2,3,4]. → Output: {even:[2,4], odd:[1,3]}
      let arr67 = [1,2,3,4];
      let group67 = {
        even : arr67.filter(n => n % 2 === 0),
        odd : arr67.filter(n => n % 2 !== 0)
      };
      cl(group67)
// 68. Group by type [1,"a",true]. → Output: {number:[1], string:["a"], boolean:[true]}
    //   let arr68 = [1,"a",true];
    //   let group68 ={
    //     Number
    //   }di
// 69. Find intersection [1,2,3] & [2,3,4]. → Output: [2,3]
      
// 70. Find union [1,2],[2,3]. → Output: [1,2,3]
    
// 71. Difference [1,2,3],[2,3]. → Output: [1]
  let arr71 = [1,2,3] [2,3];
   let a71 = [1,2,3] , b71 = [2,3];
   let diff71 = a71.filter(x => !b71.includes(x));
   cl(diff71)
// 72. Count frequency of words ["hi","hi","ok"]. → Output: {hi:2,ok:1}
// 73. Find most frequent element [2,2,3,1]. → Output: 2
// 74. Find least frequent [2,2,3,3,1]. → Output: 1
// 75. Find missing number [1,2,4,5]. → Output: 3
// 76. Find duplicates [1,2,2,3,3,4]. → Output: [2,3]
    let arr76 = [1,2,2,3,3,4];
    let dup76 = arr76.filter((val, idx) => arr76.indexOf(val)!==idx);
    cl([...new Set(dup76)])
// 77. Remove duplicates keep order [2,2,1,3]. → Output: [2,1,3]
     let arr77 = [2,2,1,3];
     let uniq77 = arr77.filter((val,idx) => arr77.indexOf(val) === idx);
     cl(uniq77)
// 78. Check subset [1,2] in [1,2,3,4]. → Output: true
     let arr78 = [1,2]  [1,2,3,4];
     let small78 = [1,2] ,big78 = [1,2,3,4];
     let subset = small78.every(el => big78.includes(el));
     cl(subset)
    
// 79. Check subset [2,5] in [1,2,3]. → Output: false
     let arr79 = [2,5]  [1,2,3];
     let small79 = [2,5]  ,big79 = [1,2,3];
     let subset2 = small79.every(el => big79.includes(el));
     cl(subset2)
    
// // 80. Count subarrays length 2 [1,2,3]. → Output: [[1,2],[2,3]]
//      let arr80 = [1,2,3];

// 81. Count elements greater than average [2,4,6]. → Output: 1
     let arr81 = [2,4,6];
     let avg81 = arr81.reduce((a,b)=> a + b,0)/arr81.length;
     let count = arr81.filter(n => n > avg81).length;
     cl(count)

// 82. Build cumulative sum [1,2,3]. → Output: [1,3,6]
    
// 83. Build cumulative product [2,3,4]. → Output: [2,6,24]
// 84. Zig-zag print [1,2,3,4,5]. → Output: 1 5 2 4 3
// 85. Chunk [1,2,3,4,5] size 2. → Output: [[1,2],[3,4],[5]]
// 86. Reverse each string ["hi","ok"]. → Output: ["ih","ko"]
      let arr86 = ["hi","ok"];
      let rev86  = arr86.map(s => s.split("").reverse().join(""));
      cl(rev86)
// 87. Flatten 3D array [[[1]],[[2]]]. → Output: [1,2]
      let arr87 = [[[1]],[[2]]];
      let flatend = arr87.flat(2);
      cl(flatend)
// 88. Count unique across [1,2,2,3]. → Output: 3
      let arr88 = [1,2,2,3];
      let unique88 = new Set(arr88);
      cl(unique88)
// 89. Find majority element [3,3,4,2,3]. → Output: 3
     
// 90. Sort strings by length ["hi","hello","a"]. → Output: ["a","hi","hello"]
   let arr90 = ["hi","hello","a"];
      
   let sorted90 = arr90.sort((a,b) => a.length - b.length);
   cl(sorted90)

