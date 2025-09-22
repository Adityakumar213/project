let todo = [];

let req = prompt("please enter the request");


while (true) {
    if (req == "quit") {
        console.log("you Quit");
        break;
    }
    if (req == "list") {
        console.log("----------");
        for (let i = 0; i < todo.length; i++) {
            console.log(i, todo[i]);
        }
        console.log("----------");

    }
    else if (req == "add") {
        let task = prompt("please enter the task");
        todo.push(task);
        console.log("Task Added");
    }

    else if (req == "delete") {
        let idx = prompt("Please Enter The Index");
        todo.splice(idx, 1);
        console * log("element deleted");

    }

    req = prompt("please enter the request");

}
