export function splitNum(n) {
  let str = n + ''
  let result = ""
  let c = 0
  for (let i = str.length - 1; i >= 0; i--) {
    result += str[i]
    c++
    if (c >= 3 && i != 0) {
      c = 0
      result += ","
    }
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

function getLastKey(obj = {}) {
  let keys = Object.keys(obj)
  return keys[keys.length - 1]
}

export function createCountryObj(obj = {}) {
  const nativeNameKey = getLastKey(obj.name.nativeName)
  const currenciesKey = getLastKey(obj.currencies)
  const languagesKey = getLastKey(obj.languages)

  let newObj = {
    flags: obj.flags.svg,
    name: obj.name.common,
    nativeName: obj.name.nativeName[nativeNameKey].common,
    population: splitNum(obj.population),
    region: obj.region,
    subregion: obj.subregion,
    capital: obj.capital.join(","),
    tld: obj.tld.join(","),
    currencies: currenciesKey,
    languages: obj.languages[languagesKey],
    borders: obj.borders,
  }

  return newObj
}