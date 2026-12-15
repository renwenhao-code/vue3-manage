import { realRequest ,request} from "@/utils/request";

export function getKlineData() {
  return realRequest.get("dayLine");
}

export function getKlineDataMock() {
  return request.get("dayLine");
}
