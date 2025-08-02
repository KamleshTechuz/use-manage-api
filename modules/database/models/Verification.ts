import BaseModel from '../BaseModel';
import { Model, RelationMappings, RelationMappingsThunk } from 'objection';
import User from './User';

class Verification extends BaseModel {
    static get tableName() {
        return 'verification';
    }

    id!: number;
    user_id!: number;
    type!:number;
    code!: string;
    created_at!: Date;
    updated_at!: Date;
    user!: User;


    static relationMappings: RelationMappings | RelationMappingsThunk = () => {
        return {
            user: {
                relation: Model.BelongsToOneRelation,
                modelClass: User,
                join: {
                    from: 'verification.user_id',
                    to: 'users.id',
                },
            },
        };
    };
}

export default Verification;
