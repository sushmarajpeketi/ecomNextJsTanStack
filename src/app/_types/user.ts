export type UserType = {
  id: string;            
  username: string;
  email: string;
  image: string | null;
  mobile?:string| null;
  role: string | null;
  createdAt?: string;    
  status?:boolean; 
  permissions:{
    [module:string] : Array<String>
  }
};



// export type PublicUserType = Pick<UserType, "id" | "username" | "image">;


export type PartialUserType = Partial<UserType>;

export type UserTypeWithFlags = UserType & {
  canEdit?: boolean;
  isAdmin?: boolean;
};
