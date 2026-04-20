const loginUrl = "https://rahulshettyacademy.com/api/ecom/auth/login";
const placeOrderUrl = "https://rahulshettyacademy.com/api/ecom/order/create-order";
let loginResponseJson;
let token;
let orderId;
let placeOrderResponseJson;

class ApiUtils{

        constructor(apiContext,loginPayload,placeOrderPayload){
            this.apiContext = apiContext;
            this.loginPayload = loginPayload;
            this.placeOrderPayload = placeOrderPayload;
        }
        

        async getToken(){
             const loginResponse = await this.apiContext.post(loginUrl,{
                        data: this.loginPayload,
                    });
            
                    loginResponseJson = await loginResponse.json();
                    console.log(loginResponseJson)
                    token = loginResponseJson.token;
                    console.log(token);
                    return token;
        }

        async placeOrder(){
            let response = {};
            response.token = await this.getToken();
             
            const placeOrderResponse = await this.apiContext.post(placeOrderUrl,{
            data:this.placeOrderPayload,
            headers:{
                'authorization':response.token,
             //  'content-type':"application/json",
            }
        })
            placeOrderResponseJson = await placeOrderResponse.json();
            response.orderId = placeOrderResponseJson.orders[0];
            return response;
        }



}
module.exports ={ApiUtils};