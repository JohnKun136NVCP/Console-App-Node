const Task = require('./task');

// Classes
/**
 * _listed:
 *  {'uuid-xxxxxx}
 */

class Tasks{
    _listed = {};
    constructor(){
        this._listed = {};
    }

    deletedTasks(id = ''){
        if ( this._listed[id]){
            delete this._listed[id];
        }
    }
    get listedArray(){
        const listed = [];
        Object.keys(this._listed).forEach( key =>{
            const task = this._listed[key];
            listed.push(task);
        })
        return listed;
    }

    loadTaskFromArray( tasks = []){
        tasks.forEach( task =>{
            this._listed[task.id] = task;
        })
    }

    //Method
    createTask(description = ''){
        const task = new Task(description);//property
        this._listed[task.id] = task;
    }

    completedList(){
        console.log();
        this.listedArray.forEach( (task,i) =>{
            const index = `${ i + 1}`.green;
            const {description, completedIn} = task;
            const state = (completedIn)
                            ? 'Completed'.green
                            : 'Not completed yet'.red;
            console.log(`${index}. ${description} :: ${state}`);
        })
    }
    completedListPendings(completed = true){
        console.log();
        let index = 0;
        this.listedArray.forEach(task=>{
            const {description,completedIn} = task;
            const state = (completedIn)
                            ? 'Completed'.green
                            : 'Not completed yet'.red;
            if (completed){
                if (completedIn){
                    index += 1;
                    console.log(`${(index.toString() + '.').green} ${description}:: ${completedIn.green}`);

                }
            }else {
                if (!completedIn){
                    index += 1;
                    console.log(`${(index.toString() + '.').green} ${description}:: ${state}`);
                }
            }
        })
    }

    toggleCompleted (ids = []){
        ids.forEach(id => {
            const task = this._listed[id];
            if (!task.completedIn){
                task.completedIn = new Date().toISOString();
            }
        });
        this.listedArray.forEach(task =>{
            if (!ids.includes(task.id)){
                this._listed[task.id].completedIn = null;
            }
        });
    }

}


module.exports = Tasks