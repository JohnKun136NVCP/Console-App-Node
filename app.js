require('colors');
const {inquirerMenu, pause,
        readInput,deletedDTasks,confirm,showListedCheckList
} = require('./helpers/inquirer');
const { saveDB, readDB } = require('./helpers/saveFile');
const Tasks = require('./models/tasks');


const main = async () => {
    
    let opt = ''
    const tasks = new Tasks();
    const taskdb = readDB();
    if ( taskdb ){
        //Something
        tasks.loadTaskFromArray(taskdb)
    }
    do{        
        opt = await inquirerMenu();
        switch (opt) {
            case '1':
                // create option
                const description = await readInput('Description: ');
                tasks.createTask(description);
                break;
            case '2':
                tasks.completedList();
                break;
            case '3':
                tasks.completedListPendings();
                break;
            case '4':
                tasks.completedListPendings(false);
                break;
            case '5':
                const ids = await showListedCheckList(tasks.listedArray);
                tasks.toggleCompleted(ids);
                break;
            case '6':
                const id = await deletedDTasks(tasks.listedArray);
                if (id !=='0'){
                    const option = await confirm("Are you sure?");
                    if (option){
                        tasks.deletedTasks(id);
                        console.log('The task has been deleted');
                    }
                }
                break;
            default:
                break;
        }

        saveDB(tasks.listedArray);
        await pause();
    
    }while(opt!=='0');

}

main();