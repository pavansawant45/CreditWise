let lastTask = Promise.resolve()

// Runs one save at a time. Each controller first reads the database and then
// writes to it, so two saves at the same moment could create duplicates.
export function runInOrder(task) {
  const result = lastTask.then(task)

  // Carry on with the next task even if this one fails
  lastTask = result.catch(() => {})
  return result
}
