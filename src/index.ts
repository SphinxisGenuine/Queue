import express from "express"

const app = express()
app.use(express.json())
type Jobstatus="pending"|"processing"|"completed"|"failed"
interface job {
jobId:string,
userId:string
status:Jobstatus
}
// const inmem:Map<string,job>= new Map()
const queue:job[]=[]

app.post('/send-email',async (req:any,res:any)=>{ 
const {userId}= req.body
const jobid=crypto.randomUUID()
const obj:job ={
jobId:jobid,
userId:userId,
status:"pending"
}
queue.push(obj)
res.json({msg:"success",})
console.log(queue)
})

app.listen(3000,()=>{
console.log("THE port is runnning on port 3000")
})