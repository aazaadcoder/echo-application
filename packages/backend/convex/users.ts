import { mutation, query } from "./_generated/server";

export const getMany = query({
    args: {},
    handler: async (ctx) => {
        const users = await ctx.db.query("users").collect();

        return users;
    }
})

export const add = mutation({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        const org = identity?.o as { id: string; rol: string; slg: string } | undefined;


        if (identity === null) {
            throw Error("Not Authenticated");
        }

        const orgId = org?.id as string;
        if(!orgId){
            throw Error("Organization Id Required");
        }

        throw Error("Tracking Error");
        const userId = await ctx.db.insert("users", { name: "Sakshi" });
        return userId;
    }
})