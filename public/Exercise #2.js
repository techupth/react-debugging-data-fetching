const nums = [1, -2, 3, -4, 5];
function lastNegativeIndex(nums) {
  let idx = -1;
  for (let i = nums.length - 1; i >= 0; i--) {
    if (nums[i] < 0) {
      return i;
    }
  }
  return idx;
}
console.log(lastNegativeIndex(nums));

//ฟังก์ชัน lastNegativeIndex มีความผิดพลาด เนื่องจากเมื่อพบเลขติดลบแล้วควรหยุดการวนลูปทันที
//  แต่ในโค้ดนี้จะยังคงวนลูปต่อไปจนกว่าจะถึงตัวเลขตัวแรก ซึ่งจะทำให้ค่าที่ส่งกลับเป็นดัชนีของเลขติดลบตัวแรก
// แทนที่จะเป็นตัวสุดท้าย
