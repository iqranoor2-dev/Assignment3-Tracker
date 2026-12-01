let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

// connect my router with my model
let Assignment = require('../models/assignment');
function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.redirect('/login');
    }
    next();
}
/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const Assignmentlist = await Assignment.find();
        res.render('Assignments/list',{
            title:'Assignments',
            Assignmentlist:Assignmentlist
        })
    }
    catch(err){
        console.log(err);
        next(err);
    }
})

/* Create Operation */
/* Get Operation */
router.get('/add', requireAuth, async(req,res,next)=>{
    try{
        res.render('Assignments/add',{
            title:'Add Assignment'
        });
    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});

/* Post Operation */
router.post('/add', requireAuth, async(req,res,next)=>{
    try{
        let newAssignment = Assignment({
            "name": req.body.name,
            "course": req.body.course,
            "deadline": req.body.deadline,
            "description": req.body.description,
            "status": req.body.status
        });

        Assignment.create(newAssignment).then(()=>{
            res.redirect('/assignments');
        });
    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
/* Update Operation */
/* Get Edit Operation */
router.get('/edit/:id', requireAuth, async(req,res,next)=>{
    try{
        const id = req.params.id;
        const assignmentToEdit = await Assignment.findById(id);

        res.render('Assignments/edit',{
            title:'Edit Assignment',
            assignment:assignmentToEdit
        });
    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
/* Post Edit Operation */
router.post('/edit/:id', requireAuth, async(req,res,next)=>{
    try{
        let id = req.params.id;
        let updatedAssignment = Assignment({
            "_id": id,
            "name": req.body.name,
            "course": req.body.course,
            "deadline": req.body.deadline,
            "description": req.body.description,
            "status": req.body.status
        });

        await Assignment.findByIdAndUpdate(id, updatedAssignment).then(()=>{
            res.redirect('/assignments');
        });
    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
/* Delete Operation */
router.get('/delete/:id', requireAuth, async(req,res,next)=>{
        try{
        let id = req.params.id;

        await Assignment.deleteOne({_id:id}).then(()=>{
            res.redirect('/assignments');
        });
    }
    catch(err)
    {
        console.error(err);
        next(err);
    }
});
module.exports = router;