const express=require('express');


const router=express.Router();

const {
    getMessages,
    createMessage,
    deleteMessage
    
}=require('../controllers/messageControllers');


// to get all the masaggs 
router.get('/',getMessages);

// to post the massages
router.post('/',createMessage);


// to delete the massages
router.delete('/:id',deleteMessage);



module.exports=router;



