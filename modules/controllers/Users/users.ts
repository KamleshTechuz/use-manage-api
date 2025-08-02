import { log } from '@divorcex/logger';
import { usersService } from '@divorcex/services';
import { Request, Response } from 'express';

const getAllUsers = async (req: Request, res: Response) => {
    try {
        const { query, user } = req;
        const users = await usersService.updateProfile(query, user);
        return res.withData(users, 'SUCCESS', 200);
    } catch (error) {
        log.error(error);
        return res.withError(error);
    }
};

const deleteUser = async (req: Request, res: Response) => {
    try {
        const { params: { id } } = req;
        const users = await usersService.deleteUser(id);
        return res.withData(users, 'SUCCESS', 200);
    } catch (error) {
        log.error(error);
        return res.withError(error);
    }
};

export default {
    getAllUsers, deleteUser
};
