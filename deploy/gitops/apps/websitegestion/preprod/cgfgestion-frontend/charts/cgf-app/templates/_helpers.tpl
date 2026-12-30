{{- define "cgf-app.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" -}}
{{- end -}}

{{- define "cgf-app.fullname" -}}
{{- if .Values.fullnameOverride -}}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" -}}
{{- else -}}
{{- $name := default .Chart.Name .Values.nameOverride -}}
{{- if contains $name .Release.Name -}}
{{- .Release.Name | trunc 63 | trimSuffix "-" -}}
{{- else -}}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" -}}
{{- end -}}
{{- end -}}
{{- end -}}

{{- define "cgf-app.labels" -}}
app.kubernetes.io/name: {{ include "cgf-app.name" . }}
helm.sh/chart: {{ .Chart.Name }}-{{ .Chart.Version }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
app.kubernetes.io/part-of: cgfgestion
cgfgestion.cgf/surface: {{ .Values.surface | quote }}
{{- end -}}

{{- define "cgf-app.selectorLabels" -}}
app.kubernetes.io/name: {{ include "cgf-app.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
cgfgestion.cgf/surface: {{ .Values.surface | quote }}
{{- end -}}

{{- define "cgf-app.serviceAccountName" -}}
{{- if .Values.serviceAccount.create -}}
{{- default (include "cgf-app.fullname" .) .Values.serviceAccount.name -}}
{{- else -}}
{{- default "default" .Values.serviceAccount.name -}}
{{- end -}}
{{- end -}}
