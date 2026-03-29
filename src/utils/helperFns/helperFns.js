export function splitNum(n) {
  let str = n + ''
  let result = ""
  let c = 0
  for (let i = str.length - 1; i >= 0; i--) {
    c++
    if (c > 3) {
      c = 0
      result += ","
    }
    result += str[i]
  }
  return result.split('').reverse().join('')
}

export function filterByRegion(arr = [], title) {
  if(title === "") return arr
  return arr.filter(country => country.region == title)
}

export function filterByName(arr = [], title) {
  if (title === "") return arr
  return arr.filter(country => country.name.common.toLowerCase().includes(title))
}