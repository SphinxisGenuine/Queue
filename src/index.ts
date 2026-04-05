import express from "express"

const app = express()
app.use(express.json())
type Jobstatus="pending"|"processing"|"completed"|"failed"
interface job {
jobId:string,
userId:string
status:Jobstatus
retrycount:number
}
const jobs:Map<string,job>= new Map()
const queueofid:string[]=[]

app.post('/send-email',async (req:any,res:any)=>{ 
const {userId}= req.body
const jobid=crypto.randomUUID()
const obj:job ={
jobId:jobid,
userId:userId,
status:"pending",
retrycount:0
}

queueofid.push(obj.jobId)
jobs.set(obj.jobId,obj)
res.json({msg:"success",})

})


app.listen(3000,()=>{
console.log("THE port is runnning on port 3000")

})

async function worker() {
  while(true){
    if(queueofid.length>0){
        const jobid = queueofid.shift()!
        const job=jobs.get(jobid)
        console.log("Job started proccesing "+job?.jobId)
        const r=Math.random()
        //succes
        if(r>0.3){
             await new Promise((res)=>{
            setTimeout(res,2000)
        },)
        job!.status="completed"
        jobs.set(jobid,job!)
        console.log("JOB is proccesed ")
        }
        //failure
        else{
            await new Promise((res)=>{setTimeout(res,1000)})
            job!.status="failed"
            job!.retrycount++
            jobs.set(jobid,job!)
            queueofid.push(jobid)
            console.log("proceesing ob failed "+job?.jobId)
        }
       
    }
    await new Promise(res=>setTimeout(res,1000))
  }
}

worker()