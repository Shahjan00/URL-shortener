BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"

def encode_base64(num):
    if num == 0:
        return BASE64[0]
    
    result = []
    
    while num > 0:
        result.append(BASE64[num % 64])
        num //= 64
    
    return ''.join(reversed(result))


print(encode_base64(10555))