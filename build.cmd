pnpm run build
docker build -t esong/depository-front:v1.0 .
docker tag esong/depository-front:v1.0 swr.ap-southeast-1.myhuaweicloud.com/esong/depository-front:v1.0
docker push swr.ap-southeast-1.myhuaweicloud.com/esong/depository-front:v1.0