import {apiClient} from "@/lib/api-client";
import {SendMessageRequest} from "@/types/SendMessageRequest";
import {SendMessageResponse} from "@/types/SendMessageResponse";


export const sendMessageService = async(params: SendMessageRequest) => {
    const {data} = await apiClient.post<SendMessageResponse>('/api/send-message', params);

    return data;
};
