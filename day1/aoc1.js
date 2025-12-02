const fs = require('fs')

function countZerosOnMove(start, direction, steps) {
  if (steps === 0) return 0

  if (start === 0) {
    return Math.floor(steps / 100)
  }

  let offset

  if (direction === 'R') {
    offset = 100 - start
  } else {
    offset = start
  }

  if (steps < offset) {
    return 0
  }

  return 1 + Math.floor((steps - offset) / 100)
}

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

    zeroCount += countZerosOnMove(dial, direction, steps)
    if (direction === 'L') {
      dial = (dial - steps) % 100
    } else {
      dial = (dial + steps) % 100
    }

    dial = (dial + 100) % 100
  })

  console.log(zeroCount)
})
