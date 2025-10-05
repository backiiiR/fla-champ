export interface IRQ_RegisterUser {
  email: string;
  password: string;
}

export interface IRQ_UpdateUser {
  email?: string;
  password?: string;
  groupIds?: string[];
}

export interface IRP_UserInfo {
  _id: string;
  email: string;
  groupIds?: string[];
}

export interface IRP_UserRegister {
  access_token: string;
}

export interface IRQ_JoinGroup {
  access_token: string;
  memberName: string;
}
