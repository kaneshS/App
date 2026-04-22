type ResendValidateCodeBaseParams = {
    reasonCode: string;
};

type ResendValidateCodeForRevealCardDetailsParams = ResendValidateCodeBaseParams & {
    reasonCode: 'reveal_card_details';
    reasonCardID: number;
};

type ResendValidateCodeParams = ResendValidateCodeForRevealCardDetailsParams;

export default ResendValidateCodeParams;