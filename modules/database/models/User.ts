import { Model, RelationMappings, RelationMappingsThunk } from "objection";
import BaseModel from "../BaseModel";
import Verification from "./Verification";

class User extends BaseModel {
  static get tableName() {
    return "users";
  }

  id!: number;
  name!: string;
  password!: string;
  email!: string;
  image_url!: string;
  status!: string;
  role!: number;
  is_email_verified!: boolean | number;

  static relationMappings: RelationMappings | RelationMappingsThunk = () => {
    return {
      verification: {
        relation: Model.HasManyRelation,
        modelClass: Verification,
        join: {
          from: "users.id",
          to: "verification.user_id",
        },
      },
    };
  };
}

export default User;
