"use server";

import { auth } from "../../../lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

//1. Require Auth
export const requireAuth = async () => {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if(!session){
        redirect("/login");
    }
    return session;
}

//2. Require UnAuth
export const requireUnAuth = async () => {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if(session){
        redirect("/");
    }
    return session;
}