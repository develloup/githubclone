package common

import (
	"net/url"
	"strings"
)

func ASCIIToStringFromInts(ascii []int) string {
	var sb strings.Builder
	for _, code := range ascii {
		sb.WriteByte(byte(code))
	}
	return sb.String()
}

func ASCIIToStringFromBytes(ascii []byte) string {
	return string(ascii)
}

func DecodeQueryParam(input string) string {
	decoded, err := url.QueryUnescape(input)
	if err != nil {
		return input // If it cannot be decoded, return the original input
	}
	return decoded
}
