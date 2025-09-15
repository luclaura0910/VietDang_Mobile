import {InteractionManager} from 'react-native'
import PriorityQueue from './PriorityQueue'
import TaskPriority from './TaskPriority'
const TASK_RUNNING_TIME_OUT = 15 * 1000 // 15s for each task to call callback function

export default class TaskQueue {
    MAX_RUNNING_TASK: number
    currentRunningTask: number
    priorityQueue: PriorityQueue
    autoStart: boolean
    taskTimeOut: number | undefined

    constructor({
        concurrentTask = 1,
        autoOptimization = true,
        taskTimeOut = TASK_RUNNING_TIME_OUT,
        autoStart = false,
    } = {}) {
        if (concurrentTask > 1 && autoOptimization) {
            concurrentTask = concurrentTask + 1
        }

        this.MAX_RUNNING_TASK = concurrentTask || 1
        this.currentRunningTask = 0
        this.priorityQueue = new PriorityQueue()
        if (taskTimeOut) this.taskTimeOut = taskTimeOut
        this.autoStart = autoStart
    }

    addTask = (task, priority = TaskPriority.MEDIUM) => {
        if (typeof task === 'object') {
            const {
                task: _task,
                priority: priorityObject = TaskPriority.MEDIUM,
            } = task
            if (_task) this.addTask(_task, priorityObject || priority)
            return
        }
        if (typeof task === 'function') {
            this.priorityQueue.push({task, priority}, priority)
        }
        if (this.autoStart) this.start()
    }

    addTasks = (tasks, priority = TaskPriority.MEDIUM) => {
        tasks.forEach((task) => this.addTask(task, priority))
    }

    clear = () => {
        this.priorityQueue?.clear()
        this.currentRunningTask = 0
    }

    start = (callback = () => {}) => {
        if (this.currentRunningTask < this.MAX_RUNNING_TASK) {
            const item = this.priorityQueue.pop()
            if (item) {
                const {task, priority} = item
                this.currentRunningTask = this.currentRunningTask + 1

                // Set Timeout for all task
                const {name} = task || {}
                const taskCompletedCallback = ({
                    name: nameTask,
                    priority: priorityTask,
                    error = null,
                    startTime,
                }: {
                    name?: any
                    priority?: any
                    error?: any
                    startTime?: any
                }) => {
                    this.currentRunningTask = Math.max(
                        this.currentRunningTask - 1,
                        0,
                    )
                    if (__DEV__) {
                        if (error) {
                            const errorMessage = nameTask
                                ? `[TaskQueue] Excute task ${nameTask} with error: ${error?.message}`
                                : `[TaskQueue] Excute task with error: ${error?.message}`
                            console.logError(errorMessage)
                        } else {
                            const duration = (Date.now() - startTime) / 1000
                            if (duration > 10) {
                                console.logInfo(
                                    `[TaskQueue] Task ${nameTask} with ${priorityTask} done in: ${duration} seconds`,
                                )
                            } else {
                                console.logInfo(
                                    `[TaskQueue] Task ${nameTask} with ${priorityTask} done in: ${duration} seconds`,
                                )
                            }
                        }
                    }
                    this.start(callback)
                }

                this.executeTask(priority, () => {
                    const startTime = Date.now()
                    if (task) {
                        console.logStart(
                            `[TaskQueue] Task ${task?.name} start with ${priority}`,
                        )
                        const promise = task()
                        if (isPromise(promise)) {
                            const timeOutPromise = taskTimeout(this.taskTimeOut)
                            const racePromise = Promise.race([
                                timeOutPromise,
                                promise,
                            ])
                            racePromise
                                .then(() => {
                                    taskCompletedCallback({
                                        name,
                                        priority,
                                        startTime,
                                    })
                                })
                                .catch((error) => {
                                    taskCompletedCallback({
                                        name,
                                        priority,
                                        startTime,
                                        error,
                                    })
                                })
                        } else {
                            const error = new Error(
                                `'${task}' name '${task?.name}' is not a promise function`,
                            )
                            taskCompletedCallback({
                                name,
                                priority,
                                startTime,
                                error,
                            })
                        }
                    } else {
                        const error = new Error("Can't excute undefined task")
                        taskCompletedCallback({
                            name,
                            priority,
                            startTime,
                            error,
                        })
                    }
                })
                this.start(callback)
            } else if (this.currentRunningTask === 0) {
                console.logSuccess('[TasksManager] Done all task')
                callback && callback()
            }
        }
    }

    executeTask = (priority, task) => {
        switch (priority) {
            case TaskPriority.IMMEDIATE:
                return task() // Execute intermediate
            case TaskPriority.HIGH:
                return Promise.resolve().then(task) // Microtask priority high than macro task
            case TaskPriority.MEDIUM:
                return setTimeout(task, 0) // Low priority high than micro task
            case TaskPriority.LOW:
                return InteractionManager.runAfterInteractions(task)
            case TaskPriority.IDLE:
                // eslint-disable-next-line no-undef
                return requestIdleCallback?.(task)
        }
    }
}

function taskTimeout(timeout) {
    return new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error('Task timeout'))
        }, timeout)
    })
}

function isPromise(promise) {
    return !!promise && typeof promise.then === 'function'
}
