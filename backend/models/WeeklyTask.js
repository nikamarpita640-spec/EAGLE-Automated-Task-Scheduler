const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
  id:        String,
  name:      String,
  done:      { type:Boolean, default:false },
  category:  { type:String, default:'Work' },
  timeSpent: { type:Number, default:null },
})

const weeklyTaskSchema = new mongoose.Schema({
  userId:  { type:mongoose.Schema.Types.ObjectId, ref:'User', required:true },
  weekKey: { type:String, required:true },
  tasks: {
    Mon:[taskSchema], Tue:[taskSchema], Wed:[taskSchema],
    Thu:[taskSchema], Fri:[taskSchema], Sat:[taskSchema], Sun:[taskSchema],
  },
  summary:  { type:String, default:'' },
}, { timestamps:true })

weeklyTaskSchema.index({ userId:1, weekKey:1 }, { unique:true })
module.exports = mongoose.model('WeeklyTask', weeklyTaskSchema)
