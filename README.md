This project is my understanding and implemenetation of queue in real world The First i learnt about it in my DS Lects then had thoght where in real world people use this then i figured it out its can be user which take longer but it dosnt need to be synhroonous eg welcome Email,EOD Reports


Queue is genrally A FIFO ,not always, There is Two End in the queue one is one is for producer where TAsk are sent a consumer side where workers pull the task and work it and send ackknowledgment  
jargon terms
Producer -> /pushtoQ
Consumer -> the side we where Take the Task from the Queue And proccess it /push or shift
Worker-> Aa procces which Take the Tasks And Procceses it
THis is Basic Flow Of Queue But This is not enogh for a Real world 


There are 2 type of Queue architecture One is push based and another is pull based

- push based is simple architectre VEry simple archi 
here  the Queu take care of everything from give the task to which procces (which prevents many thing which i am explaining in a bit)

-pull based (lot of and we have to take care many things )
 we have to write code to manually get the code and procces it 




lets assume we have 10k or 100k ppl signing up 
QUEue Becomes vey large (users might get the welcome email after days )

To solve this we introduce something which will introduce more problem things will se what are those
1. we currently have single worker which is proccesing the tasks from queue What we can do is we can increase the number of Worker Which contantly be checking the Que are thier any Task Periodically
2. U might Here the problm is solved Actually NO , imagine there is task and 2 worker pull at exactly same time they both procces the thing (samme email going twice Wasting resource )
3. For sending Email we must have external service so what hapeens it is down email not sent due to any reasonn what
We Want it to retry and also not infinetly rety we have to retry it 3 times atmax and then move it dlq


so To prevent duplication if a worker pulls it
we lock the job id using redis 
 so if i have 4 tasks in queue each task has  uuid and what it does is try to axquire lock and if it get accure it procces the job and free the lock if cant aquire that means it has alrealdy locked by  some other worker is proccesing 
 (we have to do this manually in pull base archi in push the standard queue takes care of it eg Rabbitq) 

![Description](notes.jpg)
