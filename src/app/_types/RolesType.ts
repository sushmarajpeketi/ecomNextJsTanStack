export type RolesType = {
  id: string;
  name: string;
  description?: string;
  permissions: {
    [module: string]: string[];  
  };
  isActive: boolean;
  createdAt: string;
};
