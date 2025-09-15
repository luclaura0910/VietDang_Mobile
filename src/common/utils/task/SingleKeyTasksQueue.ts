import TaskPriority from './TaskPriority';
import TaskQueue from './TaskQueue';

const TASK_TIME_OUT = 5 * 60 * 1000; // 5 minute timeout
export default class SingleKeyTasksQueue {
    taskQueues = {};
    configs = {
        concurrentTask: 1,
        autoOptimization: false,
        taskTimeOut: TASK_TIME_OUT,
        priority: TaskPriority.MEDIUM,
        autoStart: false,
    };
    constructor(configs = {}) {
        this.configs = { ...this.configs, ...configs };
    }

    addTask(key, task) {
        let taskQueue = this.taskQueues[key];
        if (!taskQueue) {
            taskQueue = new TaskQueue(this.configs);

            this.taskQueues[key] = taskQueue;
        }

        taskQueue.addTask(task, TaskPriority.MEDIUM);
    }

    startExecuteTask(key) {
        this.taskQueues[key] &&
            this.taskQueues[key].start(() => {
                this.taskQueues[key].clear();
            });
    }
}
