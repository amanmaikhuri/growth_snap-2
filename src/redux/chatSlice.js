import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    messages: [],
}

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        sendMessage: {
            reducer(state, action){
                state.messages.push(action.payload)
            },
            prepare(content) {
                return {
                    payload: {
                        id: nanoid(),
                        sender: 'user',
                        content
                    }
                }
            }
        },
        recieveMessage(state, action){
            state.messages.push({
                id:nanoid(),
                content: action.payload
            });
        },
    }
});

export const {
    sendMessage,
    recieveMessage
} = chatSlice.actions

export default chatSlice.reducer