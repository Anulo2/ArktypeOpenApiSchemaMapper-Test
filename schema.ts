import {scope, type} from "arktype";
import type { AddUserRequest, UpdateUserRequest, User, Role, RoleType as RoleApiType } from "./types";

const baseScope = {
    "#Str": "string",
    "#StrNll": "Str | null",
    "#Email": "string.email",
    "EmailNll": "Email | null",
    "#Nmbr": "number",
    "#NmbrNll": "Nmbr | null",
    "#NmbrStrNll": "NmbrStr | null",
    "#Bool": "boolean",
    "#BoolNll": "Bool | null",
    "#StrDate": "string.date.iso",
    "#StrDateNll": "StrDate | null",



    AddUserRequest: {
        name: "StrNll",
        surname: "StrNll",
        email: "Email",
    },
    UpdateUserRequest: {
        name: "StrNll",
        surname: "StrNll",
        email: "EmailNll",
    },
    RoleType: {
        id: "NmbrStr",
        value: "StrNll",
        description: "StrNll",
    },
    Role: {
        id: "NmbrStr",
        userId: "NmbrStr",
        roleType: "RoleType | null",
        roleTypeId: "NmbrStr",
        startDate: "StrDate",
        endDate: "StrDateNll",
    },

    User: {
        id: "NmbrStr",
        name: "StrNll",
        surname: "StrNll",
        email: "Email",
        "roles?": "Role[] | null",
    },

} as const

export const backendScope = scope({

    "#NmbrStr": "Nmbr | string",
    ...baseScope,
}).export()

type AssertBidirectional<A, B> = A extends B ? (B extends A ? true : never) : never;

type AddUserRequestType = typeof backendScope.AddUserRequest.infer;
type _CheckAddUserRequest = AssertBidirectional<AddUserRequest, AddUserRequestType>;
export const checkAddUserRequest: _CheckAddUserRequest = true;


type UpdateUserRequestType = typeof backendScope.UpdateUserRequest.infer;
type _CheckUpdateUserRequest = AssertBidirectional<UpdateUserRequest, UpdateUserRequestType>;
export const checkUpdateUserRequest: _CheckUpdateUserRequest = true;


type RoleTypeType = typeof backendScope.RoleType.infer;
type _CheckRoleTypeType = AssertBidirectional<RoleTypeType, RoleApiType>;
export const checkRoleTypeType: _CheckRoleTypeType = true;

type RoleType = typeof backendScope.Role.infer;
type _CheckRoleType = AssertBidirectional< RoleType, Role>;
export const checkRoleType: _CheckRoleType = true;

type UserType = typeof backendScope.User.infer;
type _CheckUserType = AssertBidirectional<UserType, User>;
export const checkUserType: _CheckUserType = true;


export const frontendScope = scope({
    "#NmbrStr": "string.numeric.parse | number",
    "#NmbrStrNull": "NmbrStr | null",
    ...baseScope,
}).export()

