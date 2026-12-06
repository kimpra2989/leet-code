/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const stack = []

  for (let i = 0; i < s.length; i++) {
    const char = s[i]

    if (stack.length > 0) {
      const top = stack.at(-1)

      if (
           false
        || top.charCodeAt(0) + 1 === char.charCodeAt(0) 
        || top.charCodeAt(0) - 1 === char.charCodeAt(0)
        || (top === 'z' && char === 'a') || (top === 'a' && char === 'z')
        ) {
          stack.pop()
          continue
        }
    }

    stack.push(char)
  }

  return stack.join('')
};