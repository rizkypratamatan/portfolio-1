import {sendMessageValidation} from "@/lib/validations/sendMessageValidation";
import {sendMessageService} from "@/services/sendMessageService";
import {useStore} from "@/stores/store";
import {PopupStatus} from "@/types/enums/PopupStatus";
import {SendMessageRequest} from "@/types/interfaces/SendMessageRequest";
import {zodResolver} from "@hookform/resolvers/zod";
import {useMutation} from "@tanstack/react-query";
import {useForm} from "react-hook-form";


export default function useSendMessage() {
    const {showPopup} = useStore();

    const {register, handleSubmit, formState: {errors}, reset} = useForm({
        resolver: zodResolver(sendMessageValidation),
        defaultValues: {
            email: '',
            message: '',
            name: ''
        }
    });

    const {mutate, isPending, isError, error, isSuccess} = useMutation({
        mutationFn: (data: SendMessageRequest) => sendMessageService(data),
        onError: (error: Error) => {
            console.log(error);

            showPopup(true, PopupStatus.Failed);
        },
        onSettled: (data) => {
            if(data && data.result) {
                showPopup(true, PopupStatus.Success);
            }
        }
    });

    const onSubmit = async(data: SendMessageRequest) => {
        mutate(data);
    };

    return {register, handleSubmit, errors, reset, onSubmit, isPending, isError, error, isSuccess};
}
