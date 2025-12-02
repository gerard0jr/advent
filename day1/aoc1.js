const fs = require('fs')

fs.readFile('input.txt', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err)
    return
  }

  let dial = 50
  let zeroCount = 0

  const values = data.trim().split('\n')

  values.forEach(value => {
    const direction = value[0]
    const steps = parseInt(value.slice(1))

    if (direction === 'L') {
      dial -= steps
    } else {
      dial += steps
    }

    dial = (dial % 100 + 100) % 100

    if (dial === 0) {
      zeroCount++
    }
  })

  console.log(zeroCount)
})
