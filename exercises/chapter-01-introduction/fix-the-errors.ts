function greet(userName: string, times: number): string {
  return userName.repeat(times);
}

// previously number = "3" , which was causing error. 
let count: number = 3;
// previously first parameter was a number , which was causing error because function expecting string.
console.log(greet('KiNG', count));