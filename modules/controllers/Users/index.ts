import express from "express";
import { accessControl } from "@divorcex/xacml";
import users from "./users";
import validations from "./validations";

const router = express.Router();

router.get('/all',
    accessControl({
        validation: validations.getUsersSchema,
        pre: [],
        secondaryValidations: []
    }),
    users.getAllUsers
);

router.delete('/:id',
    accessControl({
        validation: validations.deleteUsersSchema,
        pre: [],
        secondaryValidations: []
    }),
    users.deleteUser
);

export default router;