import express from "express";
const app = express();
app.use(express.json());
// const jobid:Map<string,job>= new Map()
const queue = [];
app.post('/send-email', async (req, res) => {
    const { userId } = req.body;
    const jobid = crypto.randomUUID();
    const obj = {
        jobId: jobid,
        userId: userId,
        status: "pending"
    };
    queue.push(obj);
    res.json({ msg: "success", });
    console.log(queue);
});
app.listen(3000, () => {
    console.log("THE port is runnning on port 3000");
});
async function worker() {
    while (true) {
        if (queue.length > 0) {
            const job = queue.shift();
            console.log("Job started proccesing " + job?.jobId);
            const r = Math.random();
            if (r > 0.3) {
                await new Promise((res) => {
                    setTimeout(res, 2000);
                });
                console.log("JOB is proccesed ");
            }
            else {
                await new Promise((res) => { setTimeout(res, 1000); });
                console.log("proceesing ob failed " + job?.jobId);
            }
        }
        await new Promise(res => setTimeout(res, 1000));
    }
}
worker();
//# sourceMappingURL=index.js.map