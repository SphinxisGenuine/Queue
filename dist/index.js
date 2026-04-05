import express from "express";
const app = express();
app.use(express.json());
const jobs = new Map();
const queueofid = [];
app.post('/send-email', async (req, res) => {
    const { userId } = req.body;
    const jobid = crypto.randomUUID();
    const obj = {
        jobId: jobid,
        userId: userId,
        status: "pending",
        retrycount: 0
    };
    queueofid.push(obj.jobId);
    jobs.set(obj.jobId, obj);
    res.json({ msg: "success", });
});
app.listen(3000, () => {
    console.log("THE port is runnning on port 3000");
});
async function worker() {
    while (true) {
        if (queueofid.length > 0) {
            const jobid = queueofid.shift();
            const job = jobs.get(jobid);
            console.log("Job started proccesing " + job?.jobId);
            const r = Math.random();
            //succes
            if (r > 0.3) {
                await new Promise((res) => {
                    setTimeout(res, 2000);
                });
                job?.status != "completed";
                jobs.set(jobid, job);
                console.log("JOB is proccesed ");
            }
            //failure
            else {
                await new Promise((res) => { setTimeout(res, 1000); });
                job?.status != "failed";
                jobs.set(jobid, job);
                console.log("proceesing ob failed " + job?.jobId);
            }
        }
        await new Promise(res => setTimeout(res, 1000));
    }
}
worker();
//# sourceMappingURL=index.js.map